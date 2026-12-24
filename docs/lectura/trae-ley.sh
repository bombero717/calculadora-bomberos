#!/bin/bash
# trae.sh ID [carpeta]: baja una ley de la copia (carpeta = es, es-md…; subcarpeta = 2 primeras letras del sha1 del identificador)
d=${2:-es}; h=$(printf %s "$1" | sha1sum | cut -c1-2); timeout 120 git -C /tmp/ley/repo show HEAD:$d/$h/$1.md > /tmp/ley/$1.md; wc -c /tmp/ley/$1.md
