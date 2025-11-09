import React, { useState, useEffect } from 'react';
import Lista from './Lista.jsx';
import '../../styles/Lista.css';



function Home() {
    const [tareas, setTareas] = useState([]);
    const [nuevaTarea, setNuevaTarea] = useState('');

    //         Usuario  
    const username = 'jeniffercollazos';
    const urlBase = `https://playground.4geeks.com/todo/users/${username}`;

    const createUser = async () => {
        try {
            const response = await fetch(urlBase, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
            });

            if (response.ok) {
                console.log('Usuario creado o existente');
            } else {
                console.log('No se puede crear el usuario');
            }
        } catch (error) {
            console.error('Error al crear el usuario', error);
        }
    };
        //  Obtener Tareas
        const getTasks = async () => {
            try {
                const response = await fetch(urlBase);
                if (response.ok) {
                    const data = await response.json();
                    console.log('tareas desde API:', data.todos);
                    
                    setTareas(data.todos || []);
                } else {
                    console.log('No se encontraron tareas');
                }
            } catch (error) {
                console.error('Error obteniendo tareas', error);
            }
        };
        // Agregar Tareas
        const handleKeyDown = async (e) => {
            if (e.key === 'Enter') {
                console.log('ingrese a handlerKeyDown');
                
                const textoLimpio = nuevaTarea.trim();
                if (textoLimpio) {
                    try {
                const response = await fetch(`https://playground.4geeks.com/todo/todos/${username}`, {
                            method: 'POST',
                            headers: { 'content-type': 'application/json' },
                            body: JSON.stringify({ 
                                label: textoLimpio, 
                                is_done: false 
                            })
                        });

                        if (response.ok) {
                            console.log('Tarea agregada correctamente');
                            
                            setNuevaTarea('');
                            getTasks();
                        } else {
                            console.log('No se pudo agregar la tarea');
                        }
                    } catch (error) {
                        console.error('Error agregando tarea', error);
                    }
                }
            }
        };
        // Eliminar Tareas
        const handleDeleteTodo = async (id) => {
            try {
                const response = await fetch( `https://playground.4geeks.com/todo/todos/${id}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    getTasks();
                } else {
                    console.log('No se pudo eliminar la tarea');
                }
            } catch (error) {
                console.error('Error eliminando tarea', error);
            }
        };
        
        //ejecutar al cargar la página
        useEffect(() => {
            createUser();
            getTasks();
        }, []);

        return (
            <div className='todo-envoltura'>
                <div className='todo-card'>
                    <input
                        type="text"
                        className="todo-input"
                        placeholder="¿Qué quieres hacer?"
                        value={nuevaTarea}
                        onChange={(e) => setNuevaTarea(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />

                    <Lista
                        tareas={tareas}
                        onDelete={handleDeleteTodo}
                    />

                    {/* contendeor de las tareas pendientes */}
                    <footer className='todo-footer'>
                        {tareas.length} {tareas.length === 1 ? 'item' : 'items'} left
                    </footer>
                </div>
                <div className='todo-stack stack-1'></div>
                <div className='todo-stack stack-2'></div>
            </div>
        );
    }

    export default Home;
