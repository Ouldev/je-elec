/**
 * État de l'interrupteur du hero (source unique, allumé par défaut).
 * Le logo JE ELEC (header + hero) s'éclaire quand il vaut `true`.
 * ⚠️ La valeur par défaut doit être celle voulue au rendu serveur : le header est rendu
 * avant le schéma, il ne doit donc jamais dépendre d'une valeur recopiée plus tard.
 */
export const usePower = () => useState<boolean>('je-power', () => true)
