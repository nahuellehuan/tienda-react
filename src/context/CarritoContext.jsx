import { createContext, useContext, useEffect, useState } from 'react';

const CarritoContext = createContext(null);
const CLAVE = 'tecnonova-carrito';

const leerCarrito = () => {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || [];
  } catch {
    return [];
  }
};

export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState(leerCarrito);

  useEffect(() => {
    localStorage.setItem(CLAVE, JSON.stringify(carrito));
  }, [carrito]);

  // Agrega un producto sin superar el stock disponible
  const addToCart = (producto, cantidad = 1) => {
    setCarrito((actual) => {
      const existente = actual.find((item) => item.id === producto.id);
      const nuevaCantidad = Math.min((existente?.cantidad || 0) + cantidad, producto.stock);
      if (nuevaCantidad <= 0) return actual;
      const nuevoItem = { ...producto, cantidad: nuevaCantidad };
      return existente
        ? actual.map((item) => (item.id === producto.id ? nuevoItem : item))
        : [...actual, nuevoItem];
    });
  };

  const cambiarCantidad = (id, cantidad) => {
    setCarrito((actual) =>
      actual.map((item) =>
        item.id === id ? { ...item, cantidad: Math.max(1, Math.min(cantidad, item.stock)) } : item
      )
    );
  };

  const eliminarDelCarrito = (id) => setCarrito((actual) => actual.filter((item) => item.id !== id));
  const vaciarCarrito = () => setCarrito([]);

  const cantidadTotal = carrito.reduce((total, item) => total + item.cantidad, 0);
  const precioTotal = carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);

  return (
    <CarritoContext.Provider
      value={{ carrito, addToCart, cambiarCantidad, eliminarDelCarrito, vaciarCarrito, cantidadTotal, precioTotal }}
    >
      {children}
    </CarritoContext.Provider>
  );
}

export const useCarrito = () => useContext(CarritoContext);
