# 25-26_DesafioAPS_HTML-CSS_Template
## Tienes lo que hemos hecho en la otra carpeta.

En el siguiente apartado aparece:

# TUTORIAL PARA AÑADIR MAS REGISTROS A LA PÁGINA

Lo primero que tenemos que hacer para añadir registros o colegios a nuestra pagina web es:

1. LEER los comentarios dentro del codigo, si estas utilizando algun editor de codigo saldra en un color diferente, por ejemplo en Visual Studio se veria de color verde.

2. Tambien debemos verificar que son los comentarios, se identifican de la siguiente forma y es que un comentario puesto tiene el siguiente aspecto:

   "<!-- Este seria el ejemplo de un comentario en HTML --!>"

   // Este tambien seria el ejemplo de un comentario.

3. Dentro de "index.html" tenemos que buscar una secuencia de codigo similar al ejemplo a continuacion  y despues va aparecer un comentario especifico que nos enseña la plantilla para añadir un nuevo registro. El comentario es el siguiente:

  // PLANTILLA DE EJEMPLO PARA AÑADIR UNO NUEVO
  // , { id: "enlace_sin_espacios", colegio: "Nombre del Colegio", titulo: "Nombre del proyecto" } 

4. Y como bien dice lo que tenemos que hacer es modificar esta plantilla colocando el identificador de la accion solidaria,  el nombre del colegio y el titulo del proyecto. PREFERIBLEMENTE EN MINUSCULAS.

5. Despues de todo esto pasamos a la pagina de "detalle.html" donde si queremos añadir un colegio nuevo con nuevas acciones solidarias lo que vamos a hacer es poner un texto igual o con la misma secuencia de codigo igual a la siguiente:

  "// --- LA SALLE MOLLERUSSA ---" ( Un comentario con nombre del colegio)
   
  "id_acccion": { colegio: "Nombre del Colegio", titulo: "Titulo de la accion solidaria", img: "Ejemplo de la imagen    solidaria.png", desc: " Esto es una descripcion de la accion solidaria" },

DOS ASPECTOS A TENER EN CUENTA AL TOCAR ESTA PARTE DE CODIGO:

   Si lo que vamos a añadir es una accion solidaria de un colegio que ya esta en el codigo no hace falta que pongamos el comentario del colegio ("// --- LA SALLE MOLLERUSSA ---").

   EL SEGUNDO ASPECTO Y EL MAS IMPORTANTE. Ya que si esto esta mal configurado puede fastidiar el codigo de la pagina y hacernos un lio. Esto es que la clave de la izquierda (ej: "id_accion") DEBE SER EXACTAMENTE igual al 'id' que se haya puesto en el index en index.html 

6. VERIFICAR. Una vez hayamos terminado de añadir o trabajar en el codigo revisamos que todo lo que hayamos introducido dentro del codigo se reproduce correctamente en la web. Si aparece bien, guardamos los cambios. Si no, cortamos lo que hemos hecho, lo ponemos en un bloc de notas y lo revisamos con un IT Expert.
           
