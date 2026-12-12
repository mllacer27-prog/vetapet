<p align="center"><img src="docs/icon.png" width="96" alt="Zoocarta"></p>

<h1 align="center">Zoocarta</h1>

<p align="center"><b>Su vida entera, contigo.</b><br>En tu móvil, en tu idioma y firmada por tu veterinario.</p>

<p align="center">
  <a href="https://github.com/mllacer27-prog/zoocarta/releases/latest/download/zoocarta.apk"><b>Descargar para Android</b></a> ·
  <a href="https://mllacer27-prog.github.io/zoocarta/">Versión web (iPhone y PC)</a> ·
  <a href="https://mllacer27-prog.github.io/zoocarta/info/">Web del proyecto</a> ·
  <a href="#english">English</a>
</p>

<p align="center">
  <img src="docs/screens/2-inicio.png" width="230" alt="Inicio: recordatorios y mascotas">
  <img src="docs/screens/3-ficha.png" width="230" alt="Ficha de una mascota con urgencias, alergias y vacunas">
  <img src="docs/screens/4-pro.png" width="230" alt="Zoocarta Pro para veterinarios">
</p>

---

## Qué es

**Zoocarta** es la carta de salud de cada animal. La lleva el dueño en el móvil, la firma el veterinario y se lee en cualquier idioma. Funciona sin cobertura y guarda los datos solo en el teléfono.

Tiene dos modos en la misma app:

- **Zoocarta**, para dueños: la salud de tus animales, con avisos y todo a mano en una urgencia.
- **Zoocarta Pro**, para veterinarios y auxiliares (ATV): tus pacientes y tu firma, contigo en cada visita, en clínica, a domicilio o en el campo.

## Para dueños

- **Ficha de cada animal**: especie, raza, edad, peso, microchip, alergias y enfermedades.
- **Vacunas** con lista de las más habituales (y opción de añadir otras), lote, laboratorio y próxima dosis calculada.
- **Escáner con la cámara**: lee el código y el texto de la etiqueta de la vacuna o el medicamento y rellena nombre, lote, laboratorio y caducidad. Todo se procesa en el móvil.
- **Medicación activa con alarma**: eliges las horas, Zoocarta avisa cada día y también puede poner la alarma en el reloj del móvil para que suene sí o sí. Los avisos se quitan solos al terminar el tratamiento.
- **Recordatorios** de vacunas, desparasitaciones y cuidados, ordenados por fecha.
- **Ficha de urgencia** con alergias y medicación, y llamada a tu clínica 24 h en dos toques.
- **Seguro**: póliza, capital de responsabilidad civil y aviso 30 días antes del vencimiento. Puedes guardar el PDF de la póliza.
- **Cerca de ti**: veterinarios, urgencias 24 h, pipicanes, peluquerías, residencias y playas para perros en un mapa, con «Cómo llegar».
- **Compartir con tu veterinario** con un PIN temporal de 24 horas.
- **Compartir Zoocarta** con un enlace de descarga por WhatsApp, correo o SMS.

## Para veterinarios (Zoocarta Pro)

- **Pacientes con PIN**: el dueño te da un PIN y ves su ficha durante 24 horas.
- **Certificar vacunas** con tu número de colegiado. El auxiliar (ATV) las deja pendientes de firma.
- **Notas de consulta** con peso, temperatura y revisión, y **resumen para el dueño** listo para enviar por WhatsApp.
- **Lote recordado** por vacuna, para no reescribirlo en cada paciente.
- **Clínica o a domicilio**, marcado con una casilla.
- **Veterinaria rural**:
  - explotaciones con su código y ubicación,
  - vacas, ovejas, cabras, cerdos, burros y aves, identificados por crotal,
  - lotes de animales y citas,
  - **tiempos de espera** de carne y leche, contados desde la última dosis, con aviso de «apta desde»,
  - **libro de tratamientos** de la explotación, exportable en CSV,
  - **receta en borrador**, con marca de antibiótico para PresVet. Solo se exporta: la app no envía nada.
- **Bloqueo obligatorio** con huella o PIN y capturas de pantalla bloqueadas.

## Idiomas

Español, English, Français, Deutsch y Русский. La app sigue el idioma del móvil y se puede cambiar en cualquier momento.

## Privacidad

- Los datos se guardan **solo en tu móvil**, en una base de datos **cifrada** (SQLCipher) cuya clave está en el almacén seguro del teléfono. No hay cuentas ni servidor.
- Bloqueo opcional con huella o PIN (obligatorio en Zoocarta Pro).
- Para buscar sitios cercanos se envía la ubicación redondeada a unos 1 km a OpenStreetMap, y solo después de aceptarlo.
- Puedes **exportar** tus datos en un archivo o **borrarlos todos** desde «Privacidad y mis datos».
- La versión web es de prueba y guarda los datos en el navegador **sin cifrar**. Para datos reales, usa la app de Android.

## Descargar

| | |
|---|---|
| **Android** | [Descargar APK](https://github.com/mllacer27-prog/zoocarta/releases/latest/download/zoocarta.apk). Ábrelo en el móvil y pulsa *Instalar*. Si Android lo pide, permite instalar desde esta fuente. Las versiones nuevas se instalan encima sin perder datos. |
| **iPhone** | Abre [mllacer27-prog.github.io/zoocarta](https://mllacer27-prog.github.io/zoocarta/) en **Safari**, pulsa *Compartir* y luego *Añadir a pantalla de inicio*. |
| **PC / Mac** | Abre [mllacer27-prog.github.io/zoocarta](https://mllacer27-prog.github.io/zoocarta/) en **Chrome o Edge** y pulsa *Instalar* en la barra de direcciones. |

Historial de versiones en [Releases](https://github.com/mllacer27-prog/zoocarta/releases).

## Estado

**Beta.** Zoocarta está en pruebas.

- Las firmas de Zoocarta Pro **aún no se verifican** con el colegio de veterinarios. Se marcan como «Certificada (sin verificar)» y **no sustituyen** al pasaporte europeo para animales de compañía, a la cartilla oficial ni a la receta oficial.
- La receta y el libro de tratamientos son borradores para exportar. No se comunican a PresVet ni a ningún registro oficial.
- La información de sitios cercanos viene de OpenStreetMap y no la verifica Zoocarta.

## Autor

Web del proyecto: [mllacer27-prog.github.io/zoocarta/info](https://mllacer27-prog.github.io/zoocarta/info/)

Creado por **Miguel Llácer** · [portfolio.mllc.blog](https://portfolio.mllc.blog/)

---

<a id="english"></a>

## English

**Zoocarta: Their whole life, with you.** It is each animal's health record: the owner carries it, the vet signs it, and it reads in any language. It works offline and keeps data only on the phone, encrypted.

- **For owners:** pet records, common-vaccine list, label scanning with the camera (name, batch, lab, expiry), daily medication reminders plus a phone clock alarm, emergency card, pet insurance with renewal reminder, nearby vets, 24 h emergency clinics, dog parks and dog beaches on a map, sharing with your vet via a 24-hour PIN.
- **Zoocarta Pro for vets and vet nurses:** patients by PIN, vaccine signing with registration number, visit notes with an owner summary for WhatsApp, remembered batch numbers, clinic or home visits, and **farm practice**: holdings, livestock by ear tag, groups, appointments, meat and milk withdrawal periods from the last dose, an exportable treatment log (CSV) and draft prescriptions. Nothing is sent to any official register.
- **Languages:** Spanish, English, French, German and Russian.
- **Privacy:** encrypted local database, no accounts, no server. Location is rounded to about 1 km and sent to OpenStreetMap only for the nearby search, after you agree.
- **Download:** [Android APK](https://github.com/mllacer27-prog/zoocarta/releases/latest/download/zoocarta.apk) · [Web app for iPhone and PC](https://mllacer27-prog.github.io/zoocarta/) (test only, data not encrypted).
- **Status:** beta. Pro signatures are not yet verified with the veterinary college and do not replace the EU pet passport or official prescriptions.

Project page: [mllacer27-prog.github.io/zoocarta/info](https://mllacer27-prog.github.io/zoocarta/info/)

Made by **Miguel Llácer** · [portfolio.mllc.blog](https://portfolio.mllc.blog/)

---

<p align="center"><sub>Mapas: datos © colaboradores de OpenStreetMap · Map data © OpenStreetMap contributors</sub></p>
