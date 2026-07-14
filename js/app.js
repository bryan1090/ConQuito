const API_URL="https://reqres.in/api/users";
const API_KEY = "pub_c97dfeb7b961b3b3994d761acb7e736e";
const bntCargar= document.getElementById("btnCargarDatos");
const listaContenedor= document.getElementById("listaTareas");
const mensaje = document.getElementById("mensaje");

async function cargarUsuarios(){
    try {
        
        mensaje.textContent = "Cargando usuarios...";
        listaContenedor.innerHTML = "";
        const respuesta= await fetch(API_URL, {
            headers: {
                'x-api-key': `${API_KEY}`
            }
        });
        if(!respuesta.ok){  
            mensaje.textContent = "Error al cargar los usuarios.";
            throw new Error("Error en la solicitud");
            return;
        }

        const datosConvertidos=await respuesta.json();
        const usuarios=datosConvertidos.data;
        mensaje.textContent="";

        usuarios.forEach(usuario => {
            const tarjeta=document.createElement("div");
            tarjeta.className="tarjeta-item";
            tarjeta.innerHTML=`
            <div style="display: flex; align-items: center; gap: 15px;">
                    <img src="${usuario.avatar}" alt="Avatar de ${usuario.first_name}" style="width: 50px; height: 50px; border-radius: 50%;">
                    <div>
                        <h4>${usuario.first_name} ${usuario.last_name}</h4>
                        <span>${usuario.email}</span>
                    </div>
                </div>
                `;
            listaContenedor.appendChild(tarjeta);
        })

    } catch (error) {
        mensaje.textContent = "Error al cargar los usuarios.";
        console.error("Error al cargar los usuarios:", error);
    }
}

if(bntCargar) {
    bntCargar.addEventListener("click", cargarUsuarios);
}