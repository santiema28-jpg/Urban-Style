import streamlit as st

st.set_page_config(
    page_title="Urban Style",
    page_icon="👕",
    layout="wide"
)

st.title("URBAN STYLE")
st.subheader("Bienvenido a nuestra tienda virtual")

st.write("Encontrá tu estilo en un solo lugar.")

nombre = st.text_input("¿Cómo te llamás?")

if st.button("Ingresar"):
    if nombre:
        st.success(f"¡Bienvenido a Urban Style, {nombre}!")
    else:
        st.warning("Ingresá tu nombre.")

st.divider()

st.header("Nuestros productos")

productos = [
    ("Remera básica", 15000),
    ("Buzo urbano", 35000),
    ("Pantalón cargo", 28000),
    ("Campera urbana", 45000)
]

for producto, precio in productos:
    st.subheader(producto)
    st.write(f"Precio: ${precio:,}".replace(",", "."))
    st.button("Ver producto", key=producto)