from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fastapi.responses import FileResponse
From fastapi.staticfiles import staticfiles

app = FastAPI(title="Urban Style API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

productos = [
    {"id": 1, "nombre": "Remera básica", "precio": 15000, "categoria": "Remeras"},
    {"id": 2, "nombre": "Buzo urbano", "precio": 35000, "categoria": "Buzos"},
    {"id": 3, "nombre": "Pantalón cargo", "precio": 28000, "categoria": "Pantalones"},
    {"id": 4, "nombre": "Campera urbana", "precio": 45000, "categoria": "Camperas"}
]

pedidos = []

class Pedido(BaseModel):
    cliente: str
    productos: list[str]
    total: float

@app.get("/")
def inicio():
    return FileResponse("index.html")

@app.get("/productos")
def listar_productos():
    return productos

@app.get("/productos/{producto_id}")
def buscar_producto(producto_id: int):
    for producto in productos:
        if producto["id"] == producto_id:
            return producto
    return {"error": "Producto no encontrado"}

@app.post("/pedidos")
def crear_pedido(pedido: Pedido):
    nuevo = {
        "id": len(pedidos) + 1,
        **pedido.model_dump()
    }
    pedidos.append(nuevo)
    return {"mensaje": "Pedido recibido", **nuevo}

@app.get("/pedidos/{pedido_id}")
def consultar_pedido(pedido_id: int):
    for pedido in pedidos:
        if pedido["id"] == pedido_id:
            return pedido
    return {"error": "Pedido no encontrado"}
    app.mount("/", StaticFiles(directory=".", html=True), name="web")
