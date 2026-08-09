**PROVA DO ALGORITMO PRIMO LINEAR**


*Via invariante de laço*

Premissa: isPrime(x) devolve true se e somente se x é primo.

Condição de existência: n ∈ ℤ ∧ n ≥ 2
Relação Final: return é a lista de todos os primos ≤ n, em ordem crescente

CASO IMEDIATO:

    n ∈ ℤ ∧ n ≤ 1  →  lança erro (fora da condição de existência)

CASO n ≥ 2:

    Invariante: no início da rodada i, a lista primeQueue contém
    exatamente os primos ≤ i−1, em ordem crescente.

    INICIALIZAÇÃO (i = 2):

        primeQueue = [] por atribuição antes do laço.
        Os primos ≤ 1 são: nenhum.
        Lista vazia = conjunto vazio. O invariante vale.

    MANUTENÇÃO (2 ≤ i ≤ n):

        Supõe-se que primeQueue contém os primos ≤ i−1, em ordem.

        Caso i primo:      isPrime(i) é true  →  push(i)
                           lista passa a conter os primos ≤ i−1 mais i,
                           ou seja, os primos ≤ i.
        Caso i composto:   isPrime(i) é false →  nada é feito
                           lista continua com os primos ≤ i−1, que são
                           também os primos ≤ i, pois i não é primo.

        Em ambos os casos a lista contém os primos ≤ i.
        A ordem se mantém: i é maior que todo elemento já presente
        (todos ≤ i−1) e o push insere no fim.

        Como (i+1)−1 = i, o invariante vale no início da rodada i+1.

    TÉRMINO:

        As rodadas vão de 2 até n; o teste falha em i = n+1.
        Pelo invariante com i = n+1: primeQueue contém os primos
        ≤ (n+1)−1 = n, em ordem crescente.
        Nada altera a lista depois do laço, logo o return entrega
        exatamente a Relação Final.

    TERMINAÇÃO:

        i cresce de 1 por rodada e o teste o limita a i ≤ n.
        O laço executa n−1 vezes e encerra.

O algoritmo é correto.

Q.E.D.