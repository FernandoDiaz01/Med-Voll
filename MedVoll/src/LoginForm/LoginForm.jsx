
import React, { useState } from 'react';
import styles from './Loginform.module.css';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Login = () => {
    const [login, setLogin] = useState('');
    const [clave, setClave] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
         const response = await api.post('/login', { login, clave });
        const { accessToken } = response.data;
        sessionStorage.setItem('accessToken', accessToken);
        navigate('/medicos');
            console.log('Token recibido:', response.data);
            alert('Login exitoso');
        } catch (error) {
            console.error('Error en el login', error);
            alert('Credenciales incorrectas');
        }
    };

    return (
        <div className={styles.container}>
            <form onSubmit={handleSubmit} className={styles.form}>
                <h2 className={styles.title}>Iniciar Sesión</h2>
                
                <input 
                    type="text" 
                    placeholder="Usuario" 
                    value={login} 
                    onChange={(e) => setLogin(e.target.value)} 
                    className={styles.input}
                />
                
                <input 
                    type="password" 
                    placeholder="Clave" 
                    value={clave} 
                    onChange={(e) => setClave(e.target.value)} 
                    className={styles.input}
                />
                
                <button type="submit" className={styles.button}>
                    Ingresar
                </button>
            </form>
        </div>
    );
};

export default Login;

