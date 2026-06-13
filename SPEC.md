1. Vision del producto 

Convertir una idea de producto en un spec estructurado con Gemini 2.5 pro. Framework que apoya con el uso de SDD para recolectar requerimientos de Spec First. Seccion.  Contiene Vision del producto, (Que hace y para quien, en una o dos oraciones. ) Usuarios y casos de uso (Quien lo usa y las 3 acciones concretas de cada rol. ), Funcionalidades (Por modulo, en forma 'el usuario puede...' / 'el sistema permite...'. ) Flujos de usuario  (Pasos exactos de cada accion clave, incluido que pasa si algo falla.) Arquitectura (App web/movil, backend, datos, auth, integraciones) 
Requisitos no funcionales (Rendimiento, seguridad, escala, idioma. ) 

2. Usuarios y casos de uso 
creador (PM/dev/fundador): escribe la idea, revisa, edita y exporta  y  que quieran desarrollar aplicaciones y deseen ayuda de Agentes para codificación.	

3. Funcionalidades 
    - el usuario puede escribir/pegar la idea del producto 

    - el sistema genera las 6 secciones con Claude 

    - el usuario puede editar y regenerar una seccion concreta 

    - el usuario puede exportar el spec a Markdown 


4. Flujos de usuario 
	
idea -> generar -> revisar/editar -> (regenerar) -> exportar                      error: si la idea es muy vaga, pedir mas detalle 

5. Arquitectura 
Aplicación web estatica usando next.js 	y tailwind.  llamada a Gemini pro 2.5 en una Route Handler

6. Requisitos no funcionales 
	manejar errores/limites de la API; salida SIEMPRE en las 6 secciones. Posibiliad de cambiar idioma a Ingles, español y quechua. 

