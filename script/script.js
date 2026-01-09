function valores(){
    const valor1 = parseInt(document.getElementById("valor1").value)
    const valor2 = parseInt(document.getElementById("valor2").value)
    if(valor1 > valor2){
        document.getElementById("resultado").textContent = `O valor ${valor1}, é maior que valor ${valor2}.`
    }else if(valor1 < valor2){
        document.getElementById("resultado").textContent = `O valor ${valor2}, é maior que valor ${valor1}.`
    }else{
        document.getElementById("resultado").textContent = `Os valores são iguais.` 
    }
}


