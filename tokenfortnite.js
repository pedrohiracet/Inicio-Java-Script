function calcularAChanceDeGanharOToken(){
    raridade = 1 / Number(document.getElementById('raridade').value)
    baus =  Number(document.getElementById('baus').value)
    hora =  Number(document.getElementById('hora').value)

    chance = 1 - Math.pow(1-raridade,baus*4)
    chancePercentual = (chance*100).toFixed(1)+'%'

    tempo = baus / hora

    document.getElementById('saida').innerHTML = 'A chance de você ter pego o TOKEN DO FORTNITE é de '+chancePercentual+' em '+tempo+' horas' 
}