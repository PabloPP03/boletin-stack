"use client"
import { useEffect, useState } from "react";

export default function Libro({searchParams}) {
    const [libroMostrar, setLibrosMostrar] = useState({});
    const id = use(searchParams);

    async function fetchLibro() {
        const request = await fetch("/api/libros/libro?id="+id);
        const body = await request.json();
        setLibrosMostrar(body);
    }

    useEffect(() => {fetchLibro()},[])




    return (
        <div>
            <p>Titulo: {libro.titulo}</p>
            <p>Contenido: {libro.contenido}</p>
            <p>Autor: {libro.autor}</p>
            <p>Fecha Publicacion: {libro.fecha_publicacion}</p> 
        </div>
    )
}