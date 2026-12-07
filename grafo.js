class Grafo {
  constructor(direcionado = false) {
    // Armazena cada vértice como chave e um Set de vizinhos como valor
    this.adjacencia = new Map();
    this.direcionado = direcionado;
  }

  adicionarVertice(vertice) {
    if (!this.adjacencia.has(vertice)) {
      this.adjacencia.set(vertice, new Set());
    }
  }

  adicionarAresta(origem, destino) {
    // Garante que ambos os vértices existam antes de conectar
    this.adicionarVertice(origem);
    this.adicionarVertice(destino);

    this.adjacencia.get(origem).add(destino);

    // Se o grafo não for direcionado, a conexão vale nos dois sentidos
    if (!this.direcionado) {
      this.adjacencia.get(destino).add(origem);
    }
  }

  removerAresta(origem, destino) {
    if (this.adjacencia.has(origem)) {
      this.adjacencia.get(origem).delete(destino);
    }

    if (!this.direcionado && this.adjacencia.has(destino)) {
      this.adjacencia.get(destino).delete(origem);
    }
  }

  removerVertice(vertice) {
    if (!this.adjacencia.has(vertice)) return;

    // Remove o vértice da lista de vizinhos de todos os outros nós
    for (const vizinhos of this.adjacencia.values()) {
      vizinhos.delete(vertice);
    }

    // Por fim, remove o próprio vértice do mapa principal
    this.adjacencia.delete(vertice);
  }

  exibirGrafo() {
    for (const [vertice, vizinhos] of this.adjacencia.entries()) {
      console.log(`${vertice} -> ${[...vizinhos].join(", ") || "(sem conexões)"}`);
    }
  }

  bfs(inicio) {
    if (!this.adjacencia.has(inicio)) return [];

    const visitados = new Set();
    const fila = [inicio]; // Fila FIFO para visitar por camadas
    const ordemVisita = [];

    visitados.add(inicio);

    while (fila.length > 0) {
      const atual = fila.shift();
      ordemVisita.push(atual);

      for (const vizinho of this.adjacencia.get(atual)) {
        if (!visitados.has(vizinho)) {
          visitados.add(vizinho);
          fila.push(vizinho);
        }
      }
    }

    return ordemVisita;
  }


  sugerirConexoes(origem) {
  if (!this.adjacencia.has(origem)) return [];

  const diretos = this.adjacencia.get(origem);
  const visitados = new Set([origem, ...diretos]);
  const fila = [...diretos];
  const sugestoes = new Set();

  while (fila.length > 0) {
    const atual = fila.shift();

    for (const vizinhoDoVizinho of this.adjacencia.get(atual) || []) {
      if (!visitados.has(vizinhoDoVizinho)) {
        visitados.add(vizinhoDoVizinho);
        sugestoes.add(vizinhoDoVizinho);
      }
    }
  }

  return [...sugestoes];
}

}

//Exemplo prático de teste (rede social / conexões)
//const rede = new Grafo(false); // Grafo não direcionado
const rede = new Grafo(true); // Grafo direcionado (Dígrafo)

rede.adicionarAresta("Ana", "Bruno");
rede.adicionarAresta("Ana", "Carla");
rede.adicionarAresta("Bruno", "Diego");
rede.adicionarAresta("Carla", "Eduardo");

console.log("Estrutura do grafo:");
rede.exibirGrafo();

console.log("\nBusca em largura (BFS) a partir de Ana:");
console.log(rede.bfs("Ana"));