const inputArray = document.getElementById("input");
const btnCuadrado = document.getElementById("btn");
const resultadoCuadrado = document.getElementById("resultado");

const elevarArrayAlCuadrado = (arrayNumeros) => arrayNumeros.map(n => n * n);

//const elevarArrayAlCuadrado = (arrayNumeros) => {
    //let resultado = []; 
    //for (let i = 0; i < arrayNumeros.length; i++) {
        //resultado.push(arrayNumeros[i] * arrayNumeros[i]); // 
    //}
    //return resultado;
//};

btnCuadrado.addEventListener("click", () => {
    const valorInput = inputArray.value; 
    let textoResultado = ""; 
    
    if (valorInput === "") {
        textoResultado = "Por favor, ingrese números separados por comas.";
    } else {
        const arrayOriginal = valorInput.split(",").map(Number);

        if (arrayOriginal.some(isNaN)) {
            textoResultado = "Error: uno o varios elementos no son números.";
        } else {
            const arrayResultado = elevarArrayAlCuadrado(arrayOriginal);
            textoResultado = `[ ${arrayResultado.join(", ")} ]`;
        }
    }
  
    resultadoCuadrado.textContent = textoResultado;
});


