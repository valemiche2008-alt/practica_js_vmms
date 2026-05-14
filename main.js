import './style.css'

const formulario = document.getElementById("form") //aqui estoy llamando al formulario 


const dataUsuario =[
    {
        id: 1,
        name :"valeria",
        email:"valemiche2008@gmail.com",
        password: "sapaperra",
        
    },

    {
        id: 1,
        name :"michelle",
        email:"miche2008@gmail.com",
        password: "perrasapa",
        
    }
]

formulario.addEventListener("submit", (e)=> {
    e.preventDefault() //es para que no salga el nombre del usuario arriba e la barrita 
    const {email, password} = Object.fromEntries(new FormData(formulario))
    const usuarioEncontrado = dataUsuario.find(usuario => usuario.email === email)
    if( email === usuarioEncontrado?.email && password === usuarioEncontrado?.password){
        alert("correcto")
    }else{
        alert("Este usuario no existe")
    }
})

