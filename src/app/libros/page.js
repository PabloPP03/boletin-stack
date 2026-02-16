"use client"
import { useEffect, useState } from "react";

export default function Libros() {
    const [librosMostrar, setLibrosMostrar] = useState([]);
    
    async function fetchLibros() {
        const request = await fetch("api/libros");
        const body = await request.json();
        setLibrosMostrar(body);
    }

    useEffect(() => {
        fetchLibros();
    }, [])

    return (
        <div>
            {librosMostrar.map((libro) => (
                <div key={libro.id}>
                    <p>Titulo: {libro.titulo}</p>
                    <p>Contenido: {libro.contenido}</p>
                    <p>Autor: {libro.autor}</p>
                    <p>Fecha_Publicacion: {libro.fecha_publicacion}</p>
                </div>
            ))}
        </div>
    )
}