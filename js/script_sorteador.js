function sorteador(){
    event.preventDefault()
    let inicio = Number(document.getElementById('num_inicial').value)
    let final = Number(document.getElementById('num_final').value)
    //alert('Inicial: '+ inicio + 'Final: '+ final)
    let num_sorteado = Math.floor(Math.random() * (final - inicio)) + inicio
    //alert(num_sorteado)

    document.getElementById('sorteado').innerHTML = 'Número Sorteado: ' + num_sorteado
}