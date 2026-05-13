1. Implementé funciones auxiliares para determinar si un día es hábil y si una hora está dentro del rango de 8:00 a 20:00. Elegí resolverlo sin librerías externas porque el ejercicio no las requería.

2. Como el ejercicio plantea una simulación simple en memoria, decidí recorrer las llamadas registradas y filtrar las correspondientes al mes solicitado. En un sistema real, con un volumen grande de datos, esta solución no sería la más eficiente: lo correcto sería obtener directamente las llamadas del período a facturar.

3. Para reflejar mejor la composición de la factura pedida en el enunciado, separé los subtotales entre llamadas locales y llamadas nacionales/internacionales.

4. Definí solo 3 provincias y 3 países como ejemplo.
