const Noeud = require('./Node');

class ListeChainee {
  constructor() {
    this.premierNoeud = null;
  }

  // Ajoute un nouveau nœud contenant valeur à la fin de la liste
  ajouterALaFin(valeur) {
    const nouveauNoeud = new Noeud(valeur);
    
    if (this.premierNoeud === null) {
      this.premierNoeud = nouveauNoeud;
    } else {
      let actuel = this.premierNoeud;
      while (actuel.noeudSuivant !== null) {
        actuel = actuel.noeudSuivant;
      }
      actuel.noeudSuivant = nouveauNoeud;
    }
  }

  // Ajoute un nouveau nœud contenant valeur au début de la liste
  ajouterAuDebut(valeur) {
    const nouveauNoeud = new Noeud(valeur);
    nouveauNoeud.noeudSuivant = this.premierNoeud;
    this.premierNoeud = nouveauNoeud;
  }

  // Renvoie le nombre total de nœuds dans la liste
  taille() {
    let compteur = 0;
    let actuel = this.premierNoeud;
    
    while (actuel !== null) {
      compteur++;
      actuel = actuel.noeudSuivant;
    }
    
    return compteur;
  }

  // Renvoie le premier nœud de la liste
  tete() {
    return this.premierNoeud;
  }

  // Renvoie le dernier nœud de la liste
  queue() {
    if (this.premierNoeud === null) {
      return null;
    }
    
    let actuel = this.premierNoeud;
    while (actuel.noeudSuivant !== null) {
      actuel = actuel.noeudSuivant;
    }
    
    return actuel;
  }

  // Renvoie le nœud à l'emplacement donné index
  a(index) {
    if (index < 0) {
      return null;
    }
    
    let actuel = this.premierNoeud;
    let indexActuel = 0;
    
    while (actuel !== null) {
      if (indexActuel === index) {
        return actuel;
      }
      actuel = actuel.noeudSuivant;
      indexActuel++;
    }
    
    return null;
  }

  // Supprime le dernier élément de la liste
  retirerDernier() {
    if (this.premierNoeud === null) {
      return;
    }
    
    // Si la liste ne contient qu'un seul élément
    if (this.premierNoeud.noeudSuivant === null) {
      this.premierNoeud = null;
      return;
    }
    
    // Trouver l'avant-dernier nœud
    let actuel = this.premierNoeud;
    while (actuel.noeudSuivant.noeudSuivant !== null) {
      actuel = actuel.noeudSuivant;
    }
    
    actuel.noeudSuivant = null;
  }

  // Renvoie vrai si la valeur passée en paramètre figure dans la liste
  contient(valeur) {
    let actuel = this.premierNoeud;
    
    while (actuel !== null) {
      if (actuel.valeur === valeur) {
        return true;
      }
      actuel = actuel.noeudSuivant;
    }
    
    return false;
  }

  // Renvoie l'index du nœud contenant la valeur, ou null si le nœud est introuvable
  trouver(valeur) {
    let actuel = this.premierNoeud;
    let index = 0;
    
    while (actuel !== null) {
      if (actuel.valeur === valeur) {
        return index;
      }
      actuel = actuel.noeudSuivant;
      index++;
    }
    
    return null;
  }

  // Représente la liste chaînée sous forme de chaîne de caractères
  versChaine() {
    let resultat = '';
    let actuel = this.premierNoeud;
    
    while (actuel !== null) {
      resultat += `( ${actuel.valeur} ) -> `;
      actuel = actuel.noeudSuivant;
    }
    
    resultat += 'null';
    return resultat;
  }

  // CRÉDIT SUPPLÉMENTAIRE
  // Insère un nouveau nœud avec les données fournies valeur à l'emplacement donné index
  insererA(valeur, index) {
    if (index < 0) {
      return;
    }
    
    // Si l'index est 0, utiliser ajouterAuDebut
    if (index === 0) {
      this.ajouterAuDebut(valeur);
      return;
    }
    
    const nouveauNoeud = new Noeud(valeur);
    let actuel = this.premierNoeud;
    let indexActuel = 0;
    
    // Trouver le nœud à l'index - 1
    while (actuel !== null && indexActuel < index - 1) {
      actuel = actuel.noeudSuivant;
      indexActuel++;
    }
    
    // Si actuel est null, l'index est hors limites
    if (actuel === null) {
      return;
    }
    
    // Insérer le nouveau nœud
    nouveauNoeud.noeudSuivant = actuel.noeudSuivant;
    actuel.noeudSuivant = nouveauNoeud;
  }

  // Supprime le nœud à l'emplacement donné index
  retirerA(index) {
    if (index < 0 || this.premierNoeud === null) {
      return;
    }
    
    // Si l'index est 0, supprimer le premier nœud
    if (index === 0) {
      this.premierNoeud = this.premierNoeud.noeudSuivant;
      return;
    }
    
    let actuel = this.premierNoeud;
    let indexActuel = 0;
    
    // Trouver le nœud à l'index - 1
    while (actuel !== null && indexActuel < index - 1) {
      actuel = actuel.noeudSuivant;
      indexActuel++;
    }
    
    // Si actuel ou actuel.noeudSuivant est null, l'index est hors limites
    if (actuel === null || actuel.noeudSuivant === null) {
      return;
    }
    
    // Supprimer le nœud
    actuel.noeudSuivant = actuel.noeudSuivant.noeudSuivant;
  }
}

module.exports = ListeChainee;
