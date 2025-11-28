/* import api from "../api";

// GET MEDICOS

export const getMedicos = async()=>{
    try {
        
        const response = await api.get('/medicos', { withCredentials: true });
        return response.data.content;
    } catch (error) {
        console.error('Error en obtener los médicos', error);
        alert('Hubo un error al cargar los médicos');
        return [];
    }
}

// ADD MEDICO

export const addMedico = async(medico)=>{
    try{
        const response = await api.post('/medicos',medico,{withCredentials:true});
        return response.data;
    }catch(error){
        console.error('Error crear el médico desde los servicios', error);
        alert('Hubo un error al crear el médico');
        return [];
    }
}
 */