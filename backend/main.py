# =================================================================
# JOURNEY 100K - BACKEND MAIN APPLICATION
# FastAPI + MongoDB + JWT Authentication
# =================================================================

from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime, timedelta
from jose import JWTError, jwt
from passlib.context import CryptContext
from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
import os
from dotenv import load_dotenv
from bson import ObjectId
import uuid

# Load environment variables
load_dotenv()

# App configuration
app = FastAPI(
    title="Journey 100k Backend",
    description="Sistema de Gestão Empresarial - API Backend",
    version="1.0.0",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Permitir todas as origens em desenvolvimento
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database configuration
MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017/journey100k")
DATABASE_NAME = "journey100k"

# JWT configuration
SECRET_KEY = os.getenv("JWT_SECRET_KEY", "your-super-secret-jwt-key-here")
ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("JWT_ACCESS_TOKEN_EXPIRE_MINUTES", "30"))

# Security
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/v1/auth/login")

# Database connection
client = None
database = None

# Pydantic Models
class UserBase(BaseModel):
    full_name: str
    email: EmailStr
    role: str = "employee"
    department: Optional[str] = None
    position: Optional[str] = None
    phone: Optional[str] = None
    is_active: bool = True

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    email: Optional[EmailStr] = None
    role: Optional[str] = None
    department: Optional[str] = None
    position: Optional[str] = None
    phone: Optional[str] = None
    is_active: Optional[bool] = None

class User(UserBase):
    id: str
    created_at: datetime
    avatar: Optional[str] = None

class UserInDB(User):
    hashed_password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: User

class TokenData(BaseModel):
    username: Optional[str] = None

# Project Models
class ProjectBase(BaseModel):
    name: str
    description: str
    client: str
    manager_id: str
    status: str = "planning"
    priority: str = "medium"
    budget: float
    start_date: str
    end_date: str
    category: Optional[str] = None
    tags: List[str] = []

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    client: Optional[str] = None
    manager_id: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    budget: Optional[float] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    category: Optional[str] = None
    tags: Optional[List[str]] = None

class Project(ProjectBase):
    id: str
    progress: int = 0
    spent: float = 0
    tasks_completed: int = 0
    tasks_total: int = 1
    created_at: datetime
    team: List[str] = []

# Transaction Models
class TransactionBase(BaseModel):
    type: str  # income or expense
    amount: float
    description: str
    category: str
    subcategory: Optional[str] = None
    status: str = "pending"
    due_date: str
    client: Optional[str] = None
    supplier: Optional[str] = None
    invoice_number: Optional[str] = None
    payment_method: Optional[str] = None

class TransactionCreate(TransactionBase):
    pass

class TransactionUpdate(BaseModel):
    type: Optional[str] = None
    amount: Optional[float] = None
    description: Optional[str] = None
    category: Optional[str] = None
    subcategory: Optional[str] = None
    status: Optional[str] = None
    due_date: Optional[str] = None
    client: Optional[str] = None
    supplier: Optional[str] = None
    invoice_number: Optional[str] = None
    payment_method: Optional[str] = None

class Transaction(TransactionBase):
    id: str
    created_at: datetime
    paid_date: Optional[str] = None

# Utility functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def generate_id():
    return str(uuid.uuid4())

async def get_user_by_email(email: str):
    if database is None:
        return None
    user = await database.users.find_one({"email": email})
    if user:
        user["id"] = str(user["_id"])
        del user["_id"]
    return user

async def get_user_by_id(user_id: str):
    if database is None:
        return None
    try:
        user = await database.users.find_one({"_id": ObjectId(user_id)})
        if user:
            user["id"] = str(user["_id"])
            del user["_id"]
        return user
    except:
        return None

async def authenticate_user(email: str, password: str):
    user = await get_user_by_email(email)
    if not user:
        return False
    if not verify_password(password, user["hashed_password"]):
        return False
    return user

async def get_current_user(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
        token_data = TokenData(username=username)
    except JWTError:
        raise credentials_exception
    
    user = await get_user_by_email(email=token_data.username)
    if user is None:
        raise credentials_exception
    return user

# Database Events
@app.on_event("startup")
async def startup_db_client():
    global client, database
    client = AsyncIOMotorClient(MONGO_URL)
    database = client[DATABASE_NAME]
    
    # Create default admin user if not exists
    admin_user = await database.users.find_one({"email": "admin@soluzionegiusta.com"})
    if not admin_user:
        hashed_password = get_password_hash("admin")
        admin_data = {
            "_id": ObjectId(),
            "full_name": "Pedro Fraquete",
            "email": "admin@soluzionegiusta.com",
            "role": "super_admin",
            "department": "Administração",
            "position": "CEO",
            "phone": "(11) 99999-0000",
            "is_active": True,
            "hashed_password": hashed_password,
            "created_at": datetime.utcnow(),
            "avatar": "PF"
        }
        await database.users.insert_one(admin_data)
        print("✅ Default admin user created")
    
    # Create sample data if collections are empty
    await create_sample_data()

async def create_sample_data():
    """Create sample data for demonstration"""
    try:
        # Sample employees
        if await database.users.count_documents({}) <= 1:  # Only admin exists
            sample_employees = [
                {
                    "_id": ObjectId(),
                    "full_name": "João Marcos Silva",
                    "email": "joao@soluzionegiusta.com",
                    "role": "manager",
                    "department": "Desenvolvimento",
                    "position": "Tech Lead",
                    "phone": "(11) 99999-0002",
                    "is_active": True,
                    "hashed_password": get_password_hash("123456"),
                    "created_at": datetime.utcnow(),
                    "avatar": "JM"
                },
                {
                    "_id": ObjectId(),
                    "full_name": "Maria Silva Santos",
                    "email": "maria@soluzionegiusta.com",
                    "role": "manager",
                    "department": "Design",
                    "position": "Design Lead", 
                    "phone": "(11) 99999-0003",
                    "is_active": True,
                    "hashed_password": get_password_hash("123456"),
                    "created_at": datetime.utcnow(),
                    "avatar": "MS"
                }
            ]
            await database.users.insert_many(sample_employees)
            print("✅ Sample employees created")
        
        # Sample projects
        if await database.projects.count_documents({}) == 0:
            admin_id = (await database.users.find_one({"email": "admin@soluzionegiusta.com"}))["_id"]
            manager_id = (await database.users.find_one({"email": "joao@soluzionegiusta.com"}))["_id"]
            
            sample_projects = [
                {
                    "_id": ObjectId(),
                    "name": "Sistema ERP Completo",
                    "description": "Desenvolvimento de sistema ERP completo para gestão empresarial",
                    "client": "Empresa ABC Ltda",
                    "manager_id": str(manager_id),
                    "status": "in_progress",
                    "priority": "high",
                    "budget": 150000.0,
                    "spent": 112500.0,
                    "progress": 75,
                    "start_date": "2025-08-01",
                    "end_date": "2025-12-31",
                    "category": "Desenvolvimento",
                    "tags": ["ERP", "Sistema", "Gestão"],
                    "tasks_completed": 28,
                    "tasks_total": 45,
                    "team": [str(manager_id)],
                    "created_at": datetime.utcnow()
                },
                {
                    "_id": ObjectId(),
                    "name": "Website Institucional",
                    "description": "Desenvolvimento do novo website institucional responsivo",
                    "client": "Soluzione Giusta",
                    "manager_id": str(admin_id),
                    "status": "completed",
                    "priority": "medium",
                    "budget": 25000.0,
                    "spent": 23500.0,
                    "progress": 100,
                    "start_date": "2025-07-01",
                    "end_date": "2025-09-15",
                    "category": "Design",
                    "tags": ["Website", "Responsivo"],
                    "tasks_completed": 15,
                    "tasks_total": 15,
                    "team": [str(admin_id)],
                    "created_at": datetime.utcnow()
                }
            ]
            await database.projects.insert_many(sample_projects)
            print("✅ Sample projects created")
        
        # Sample transactions
        if await database.transactions.count_documents({}) == 0:
            sample_transactions = [
                {
                    "_id": ObjectId(),
                    "type": "income",
                    "amount": 50000.0,
                    "description": "Pagamento Sistema ERP - Cliente ABC",
                    "category": "Projetos",
                    "subcategory": "Desenvolvimento",
                    "status": "paid",
                    "due_date": "2025-09-20",
                    "paid_date": "2025-09-20",
                    "client": "Empresa ABC Ltda",
                    "invoice_number": "INV-2025-001",
                    "payment_method": "Transferência",
                    "created_at": datetime.utcnow()
                },
                {
                    "_id": ObjectId(),
                    "type": "expense",
                    "amount": 25750.0,
                    "description": "Licenças Software - Desenvolvimento",
                    "category": "Tecnologia",
                    "subcategory": "Software",
                    "status": "paid",
                    "due_date": "2025-09-22",
                    "paid_date": "2025-09-22",
                    "supplier": "Software House XYZ",
                    "invoice_number": "INV-2025-002",
                    "payment_method": "Cartão Corporativo",
                    "created_at": datetime.utcnow()
                }
            ]
            await database.transactions.insert_many(sample_transactions)
            print("✅ Sample transactions created")
            
    except Exception as e:
        print(f"❌ Error creating sample data: {e}")

@app.on_event("shutdown")
async def shutdown_db_client():
    if client:
        client.close()

# Routes
@app.get("/")
async def root():
    return {
        "message": "Journey 100k Backend API",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/api/health")
async def health_check():
    try:
        # Test database connection
        db_status = "connected" if database is not None else "disconnected"
        if database is not None:
            # Simple ping to test connection
            await database.command("ping")
        
        return {
            "status": "healthy",
            "timestamp": datetime.utcnow(),
            "database": db_status
        }
    except Exception as e:
        return {
            "status": "unhealthy", 
            "timestamp": datetime.utcnow(),
            "database": "error",
            "error": str(e)
        }

# Authentication Routes
@app.post("/api/v1/auth/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    # Support both email and username (admin) login
    user = None
    
    # Try email first
    if "@" in form_data.username:
        user = await authenticate_user(form_data.username, form_data.password)
    else:
        # Try admin username
        if form_data.username == "admin":
            user = await authenticate_user("admin@soluzionegiusta.com", form_data.password)
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user["email"]}, expires_delta=access_token_expires
    )
    
    # Clean user data for response
    clean_user = User(
        id=user["id"],
        full_name=user["full_name"],
        email=user["email"],
        role=user["role"],
        department=user.get("department"),
        position=user.get("position"),
        phone=user.get("phone"),
        is_active=user["is_active"],
        created_at=user["created_at"],
        avatar=user.get("avatar")
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": clean_user
    }

@app.get("/api/v1/auth/me", response_model=User)
async def get_current_user_info(current_user: dict = Depends(get_current_user)):
    return User(
        id=current_user["id"],
        full_name=current_user["full_name"],
        email=current_user["email"],
        role=current_user["role"],
        department=current_user.get("department"),
        position=current_user.get("position"),
        phone=current_user.get("phone"),
        is_active=current_user["is_active"],
        created_at=current_user["created_at"],
        avatar=current_user.get("avatar")
    )

# Users/Employees Routes
@app.get("/api/v1/employees", response_model=List[User])
async def get_employees(current_user: dict = Depends(get_current_user)):
    # Check permissions
    if current_user["role"] not in ["super_admin", "admin", "manager"]:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    cursor = database.users.find({})
    employees = []
    async for employee in cursor:
        employee["id"] = str(employee["_id"])
        del employee["_id"]
        if "hashed_password" in employee:
            del employee["hashed_password"]
        employees.append(employee)
    
    return employees

@app.post("/api/v1/employees", response_model=User)
async def create_employee(
    employee: UserCreate,
    current_user: dict = Depends(get_current_user)
):
    # Check permissions
    if current_user["role"] not in ["super_admin", "admin"]:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    # Check if email already exists
    existing_user = await get_user_by_email(employee.email)
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    hashed_password = get_password_hash(employee.password)
    employee_data = employee.dict()
    del employee_data["password"]
    employee_data["hashed_password"] = hashed_password
    employee_data["created_at"] = datetime.utcnow()
    employee_data["avatar"] = "".join([word[0].upper() for word in employee.full_name.split()])
    employee_data["_id"] = ObjectId()
    
    result = await database.users.insert_one(employee_data)
    
    # Get created employee
    created_employee = await database.users.find_one({"_id": result.inserted_id})
    created_employee["id"] = str(created_employee["_id"])
    del created_employee["_id"]
    del created_employee["hashed_password"]
    
    return created_employee

@app.put("/api/v1/employees/{employee_id}", response_model=User)
async def update_employee(
    employee_id: str,
    employee_update: UserUpdate,
    current_user: dict = Depends(get_current_user)
):
    if current_user["role"] not in ["super_admin", "admin"]:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    try:
        # Update employee
        update_data = {k: v for k, v in employee_update.dict().items() if v is not None}
        
        result = await database.users.update_one(
            {"_id": ObjectId(employee_id)},
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Employee not found")
        
        # Get updated employee
        updated_employee = await database.users.find_one({"_id": ObjectId(employee_id)})
        updated_employee["id"] = str(updated_employee["_id"])
        del updated_employee["_id"]
        del updated_employee["hashed_password"]
        
        return updated_employee
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.delete("/api/v1/employees/{employee_id}")
async def delete_employee(
    employee_id: str,
    current_user: dict = Depends(get_current_user)
):
    if current_user["role"] != "super_admin":
        raise HTTPException(status_code=403, detail="Only super admin can delete employees")
    
    try:
        result = await database.users.delete_one({"_id": ObjectId(employee_id)})
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Employee not found")
        
        return {"message": "Employee deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# Projects Routes
@app.get("/api/v1/projects", response_model=List[Project])
async def get_projects(current_user: dict = Depends(get_current_user)):
    cursor = database.projects.find({})
    projects = []
    async for project in cursor:
        project["id"] = str(project["_id"])
        del project["_id"]
        
        # Get manager name
        if "manager_id" in project:
            try:
                manager = await database.users.find_one({"_id": ObjectId(project["manager_id"])})
                project["manager"] = manager["full_name"] if manager else "N/A"
            except:
                project["manager"] = "N/A"
        
        projects.append(project)
    
    return projects

@app.post("/api/v1/projects", response_model=Project)
async def create_project(
    project: ProjectCreate,
    current_user: dict = Depends(get_current_user)
):
    if current_user["role"] not in ["super_admin", "admin", "manager"]:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    project_data = project.dict()
    project_data["progress"] = 0
    project_data["spent"] = 0
    project_data["tasks_completed"] = 0
    project_data["tasks_total"] = 1
    project_data["created_at"] = datetime.utcnow()
    project_data["team"] = []
    project_data["_id"] = ObjectId()
    
    result = await database.projects.insert_one(project_data)
    
    created_project = await database.projects.find_one({"_id": result.inserted_id})
    created_project["id"] = str(created_project["_id"])
    del created_project["_id"]
    
    # Add manager name
    if "manager_id" in created_project:
        try:
            manager = await database.users.find_one({"_id": ObjectId(created_project["manager_id"])})
            created_project["manager"] = manager["full_name"] if manager else "N/A"
        except:
            created_project["manager"] = "N/A"
    
    return created_project

@app.put("/api/v1/projects/{project_id}", response_model=Project)
async def update_project(
    project_id: str,
    project_update: ProjectUpdate,
    current_user: dict = Depends(get_current_user)
):
    if current_user["role"] not in ["super_admin", "admin", "manager"]:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    try:
        update_data = {k: v for k, v in project_update.dict().items() if v is not None}
        
        result = await database.projects.update_one(
            {"_id": ObjectId(project_id)},
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Project not found")
        
        # Get updated project
        updated_project = await database.projects.find_one({"_id": ObjectId(project_id)})
        updated_project["id"] = str(updated_project["_id"])
        del updated_project["_id"]
        
        # Add manager name
        if "manager_id" in updated_project:
            try:
                manager = await database.users.find_one({"_id": ObjectId(updated_project["manager_id"])})
                updated_project["manager"] = manager["full_name"] if manager else "N/A"
            except:
                updated_project["manager"] = "N/A"
        
        return updated_project
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.delete("/api/v1/projects/{project_id}")
async def delete_project(
    project_id: str,
    current_user: dict = Depends(get_current_user)
):
    if current_user["role"] not in ["super_admin", "admin"]:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    try:
        result = await database.projects.delete_one({"_id": ObjectId(project_id)})
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Project not found")
        
        return {"message": "Project deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# Transactions Routes
@app.get("/api/v1/transactions", response_model=List[Transaction])
async def get_transactions(current_user: dict = Depends(get_current_user)):
    if current_user["role"] not in ["super_admin", "admin"]:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    cursor = database.transactions.find({})
    transactions = []
    async for transaction in cursor:
        transaction["id"] = str(transaction["_id"])
        del transaction["_id"]
        transactions.append(transaction)
    
    return transactions

@app.post("/api/v1/transactions", response_model=Transaction)
async def create_transaction(
    transaction: TransactionCreate,
    current_user: dict = Depends(get_current_user)
):
    if current_user["role"] not in ["super_admin", "admin"]:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    transaction_data = transaction.dict()
    transaction_data["created_at"] = datetime.utcnow()
    transaction_data["_id"] = ObjectId()
    
    result = await database.transactions.insert_one(transaction_data)
    
    created_transaction = await database.transactions.find_one({"_id": result.inserted_id})
    created_transaction["id"] = str(created_transaction["_id"])
    del created_transaction["_id"]
    
    return created_transaction

@app.put("/api/v1/transactions/{transaction_id}", response_model=Transaction)
async def update_transaction(
    transaction_id: str,
    transaction_update: TransactionUpdate,
    current_user: dict = Depends(get_current_user)
):
    if current_user["role"] not in ["super_admin", "admin"]:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    try:
        update_data = {k: v for k, v in transaction_update.dict().items() if v is not None}
        
        result = await database.transactions.update_one(
            {"_id": ObjectId(transaction_id)},
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Transaction not found")
        
        # Get updated transaction
        updated_transaction = await database.transactions.find_one({"_id": ObjectId(transaction_id)})
        updated_transaction["id"] = str(updated_transaction["_id"])
        del updated_transaction["_id"]
        
        return updated_transaction
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.delete("/api/v1/transactions/{transaction_id}")
async def delete_transaction(
    transaction_id: str,
    current_user: dict = Depends(get_current_user)
):
    if current_user["role"] not in ["super_admin", "admin"]:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    try:
        result = await database.transactions.delete_one({"_id": ObjectId(transaction_id)})
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Transaction not found")
        
        return {"message": "Transaction deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# Dashboard/Analytics Routes
@app.get("/api/v1/analytics/dashboard")
async def get_dashboard_analytics(current_user: dict = Depends(get_current_user)):
    try:
        # Calculate metrics from real data
        total_employees = await database.users.count_documents({})
        active_employees = await database.users.count_documents({"is_active": True})
        
        total_projects = await database.projects.count_documents({})
        active_projects = await database.projects.count_documents({"status": "in_progress"})
        completed_projects = await database.projects.count_documents({"status": "completed"})
        
        # Financial metrics
        pipeline_income = [
            {"$match": {"type": "income"}},
            {"$group": {"_id": None, "total": {"$sum": "$amount"}}}
        ]
        pipeline_expenses = [
            {"$match": {"type": "expense"}},
            {"$group": {"_id": None, "total": {"$sum": "$amount"}}}
        ]
        
        income_result = await database.transactions.aggregate(pipeline_income).to_list(1)
        expenses_result = await database.transactions.aggregate(pipeline_expenses).to_list(1)
        
        total_income = income_result[0]["total"] if income_result else 0
        total_expenses = expenses_result[0]["total"] if expenses_result else 0
        
        return {
            "metrics": {
                "revenue": {
                    "total": total_income,
                    "monthly": total_income * 0.8,  # Assume 80% is monthly
                    "growth": 18.2
                },
                "projects": {
                    "active": active_projects,
                    "completed": completed_projects,
                    "total": total_projects
                },
                "employees": {
                    "active": active_employees,
                    "new_this_month": 1  # Simplified for now
                },
                "tasks": {
                    "completed": 284,
                    "completion_rate": 94
                }
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)