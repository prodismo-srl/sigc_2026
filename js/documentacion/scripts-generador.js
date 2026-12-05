// ---------- Utilidades ----------
// Arrays de meses
const monthsEs = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
const monthsEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// const months = lang === 'es' ? monthsEs : monthsEn;

// Helper para escape HTML
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function (m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// Convierte fecha YYYY-MM-DD a objeto con día, mes nombre, año, fecha corta
function parseFechaAcuerdo(dateString) {
    if (!dateString) return { diaLargo: "09", mesLargo: "Enero", mesLargoEn: "January", mesNumero: 1, anoLargo: "2026", fechaCorta: "09/01/2026" };
    const parts = dateString.split('-');
    if (parts.length !== 3) return { diaLargo: "09", mesLargo: "Enero", mesLargoEn: "January", mesNumero: 1, anoLargo: "2026", fechaCorta: "09/01/2026" };
    const year = parts[0];
    const month = parseInt(parts[1], 10);
    const day = parseInt(parts[2], 10);
    if (isNaN(month) || isNaN(day)) return { diaLargo: "09", mesLargo: "Enero", mesLargoEn: "January", mesNumero: 1, anoLargo: "2026", fechaCorta: "09/01/2026" };
    
    const diaLargo = day.toString(); // <--- AGREGAR ESTA LÍNEA
    const fechaCorta = `${day.toString().padStart(2, '0')}/${month.toString().padStart(2, '0')}/${year}`;
    const monthNumber = month;
    const monthNameSpanish = monthsEs[monthNumber - 1];
    const monthNameEnglish = monthsEn[monthNumber - 1];
    
    return { diaLargo, mesLargo: monthNameSpanish, mesLargoEn: monthNameEnglish, mesNumero: monthNumber, anoLargo: year, fechaCorta };
}

// Obtener fecha actual en formato YYYY-MM-DD
function getCurrentDateString() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Al inicializar (después de definir fields)
const fechaInput = document.getElementById('fechaAcuerdo');
if (fechaInput && !fechaInput.value) {
    fechaInput.value = getCurrentDateString();
}

let currentLang = 'es';   // 'es' o 'en'
const translateBtn = document.getElementById('translateBtn');

// ---------- PLANTILLA PRINCIPAL DEL CONTRATO (estructura fiel al documento original) ----------
function generateContractHTML(data, lang = 'es') {
    // --- Textos estáticos según idioma ---
    const texts = {
        // Para español (es)
        es: {
            headerBadge: "Conforme a Normas TISAX (AL2) & ISO/IEC 27001:2022",
            title: "Acuerdo de Confidencialidad y Cláusulas de Seguridad",
            partiesTitle: "1. PARTES",
            objectTitle: "2. OBJETO DEL ACUERDO",
            definitionsTitle: "3. DEFINICIONES",
            securityPrinciplesTitle: "4. PRINCIPIOS DE SEGURIDAD DE LA INFORMACIÓN (ISO 27001 - TISAX (AL2))",
            obligationsTitle: "5. OBLIGACIONES DEL PRESTADOR (ISO 27001 / TISAX (AL2))",
            clientObligationsTitle: "6. OBLIGACIONES DEL CLIENTE",
            scopeTitle: "7. ALCANCE DE LOS SERVICIOS",
            excludedSubtitle: "7.1 Servicios excluidos del alcance",
            ipTitle: "8. PROPIEDAD INTELECTUAL",
            incidentTitle: "9. INCIDENTES DE SEGURIDAD Y REPORTE OBLIGATORIO",
            verificationTitle: "10. VERIFICACIÓN DEL CUMPLIMIENTO",
            returnTitle: "11. DEVOLUCIÓN Y DESTRUCCIÓN DE LA INFORMACIÓN",
            termTitle: "12. PLAZO DE VIGENCIA",
            terminationTitle: "13. RESCISIÓN",
            jurisdictionTitle: "14. JURISDICCIÓN",
            addressesTitle: "15. DOMICILIOS",
            signatureText: "En prueba de conformidad, se firman dos ejemplares de idéntico tenor, en la Ciudad de Córdoba,",
            clientLabel: "PRODISMO SRL",
            clientRole: "%CARGO%",
            providerLabel: "EL PRESTADOR",
            providerRole: "Representante Legal",
            footerNote: "*F612-IT-2 Rev. 1 Documento generado bajo lineamientos TISAX (AL2) & ISO/IEC 27001:2022. La firma digital o manuscrita valida el acuerdo.",
            
            betweenParties: "Entre",
            and: "y",
            partiesParagraph: "Entre <strong>PRODISMO SRL, CUIT 33-54778858-9</strong>, con domicilio en Av. Japón 2230, Ciudad de Córdoba, representada por %CLIENTE%, %CARGO% (en adelante \"<strong>EL CLIENTE</strong>\") y <strong>%PROVEEDOR%</strong>, representada por %REPRESENTANTE%, %ID%, con domicilio en %DOMICILIO% (en adelante \"<strong>EL PRESTADOR</strong>\"); se celebra el presente <strong>Contrato de Confidencialidad y Alcance de Servicios</strong>, conforme a las exigencias de <strong>TISAX</strong> — Information Security Assessment e <strong>ISO/IEC 27001:2022</strong>.",
            objectPurpose: "El presente acuerdo tiene por finalidad:",
            objectPoints: [
                "Establecer las obligaciones de confidencialidad, protección y uso adecuado de la información que <strong>EL PRESTADOR</strong> reciba, procese o gestione para <strong>EL CLIENTE</strong>.",
                "Definir el alcance de los servicios, roles y responsabilidades bajo estándares de seguridad.",
                "Asegurar el cumplimiento de las normas <strong>ISO/IEC 27001:2022, TISAX (AL2)</strong> y la guía ISO/IEC 27002."
            ],
            objectApplicability: "Este acuerdo aplica a toda la información en formato físico, digital, verbal, audiovisual o cualquier otro medio.",
            confidentialityLabel: "<strong>Información Confidencial:</strong>",
            coveredLabel: "<strong>Información cubierta por este acuerdo:</strong>",
            projectLabel: "<strong>Proyecto(s) o servicio objeto:</strong>",
            servicesLabel: "<strong>Servicios:</strong>",
            providerCommitPrinciples: "<strong>EL PRESTADOR</strong> se compromete a cumplir los principios de:",
            providerCommitObligations: "<strong>EL PRESTADOR</strong> se compromete a:",
            providerWillProvide: "<strong>EL PRESTADOR</strong> brindará al <strong>CLIENTE</strong> los siguientes servicios según contratos u órdenes de trabajo vigentes:",
            datePrefix: "a los",
            dateDay: "día/s del mes de",
            dateOf: "de",

            noServicesDetail: "Sin servicios detallados adicionales.",
            noExclusionsDefined: "No se han definido exclusiones específicas.",
            dateLabel: "Fecha",
            signatureLabel: "Firma y aclaración"
        },
        // Para inglés (en)
        en: {
            headerBadge: "Compliant with TISAX (AL2) & ISO/IEC 27001:2022",
            title: "Non Disclosure Agreement and Security Clauses",
            partiesTitle: "1. PARTIES",
            objectTitle: "2. PURPOSE OF THE AGREEMENT",
            definitionsTitle: "3. DEFINITIONS",
            securityPrinciplesTitle: "4. INFORMATION SECURITY PRINCIPLES (ISO 27001 - TISAX (AL2))",
            obligationsTitle: "5. OBLIGATIONS OF THE PROVIDER (ISO 27001 / TISAX (AL2))",
            clientObligationsTitle: "6. OBLIGATIONS OF THE CLIENT",
            scopeTitle: "7. SCOPE OF SERVICES",
            excludedSubtitle: "7.1 Services excluded from the scope",
            ipTitle: "8. INTELLECTUAL PROPERTY",
            incidentTitle: "9. SECURITY INCIDENTS AND MANDATORY REPORTING",
            verificationTitle: "10. VERIFICATION OF COMPLIANCE",
            returnTitle: "11. RETURN AND DESTRUCTION OF INFORMATION",
            termTitle: "12. TERM OF VALIDITY",
            terminationTitle: "13. TERMINATION",
            jurisdictionTitle: "14. JURISDICTION",
            addressesTitle: "15. NOTICE ADDRESSES",
            signatureText: "As proof of agreement, two copies of identical content are signed in the City of Córdoba,",
            clientLabel: "PRODISMO SRL",
            clientRole: "%CARGO%",
            providerLabel: "THE PROVIDER",
            providerRole: "Legal Representative",
            footerNote: "*F612-IT-2 Rev. 1 Document generated under TISAX (AL2) and ISO/IEC 27001:2022 guidelines. Digital or handwritten signature validates the agreement.",

            betweenParties: "Between",
            and: "and",
            partiesParagraph: "Between <strong>PRODISMO SRL, TAX ID 33-54778858-9</strong>, with registered address at Av. Japón 2230, City of Córdoba, represented by %CLIENTE%, %CARGO% (hereinafter \"<strong>THE CLIENT</strong>\") and <strong>%PROVEEDOR%</strong>, represented by %REPRESENTANTE%, %ID%, with address at %DOMICILIO% (hereinafter \"<strong>THE PROVIDER</strong>\"); this <strong>Confidentiality and Scope of Services Agreement</strong> is entered into, in compliance with the requirements of <strong>TISAX</strong> — Information Security Assessment and <strong>ISO/IEC 27001:2022</strong>.",
            objectPurpose: "This agreement aims to:",
            objectPoints: [
                "Establish the confidentiality, protection and proper use obligations of the information that <strong>THE PROVIDER</strong> receives, processes or manages for <strong>THE CLIENT</strong>.",
                "Define the scope of services, roles and responsibilities under security standards.",
                "Ensure compliance with <strong>ISO/IEC 27001:2022, TISAX (AL2)</strong> and the ISO/IEC 27002 guidance."
            ],
            objectApplicability: "This agreement applies to information in physical, digital, verbal, audiovisual or any other media.",
            confidentialityLabel: "<strong>Confidential Information:</strong>",
            coveredLabel: "<strong>Information covered by this agreement:</strong>",
            projectLabel: "<strong>Project(s) or service covered:</strong>",
            servicesLabel: "<strong>Services:</strong>",
            providerCommitPrinciples: "<strong>THE PROVIDER</strong> undertakes to comply with the following principles:",
            providerCommitObligations: "<strong>THE PROVIDER</strong> undertakes to:",
            providerWillProvide: "<strong>THE PROVIDER</strong> will provide <strong>THE CLIENT</strong> with the following services according to current contracts or work orders:",
            datePrefix: "on the",
            dateDay: "day/s of",
            dateOf: "of",

            noServicesDetail: "No additional services detailed.",
            noExclusionsDefined: "No specific exclusions have been defined.",
            dateLabel: "Date",
            signatureLabel: "Signature and printed name"
        }
    };
    const t = texts[lang];

    // Construcción de listas dinámicas (sin traducción)
    const alcanceLines = data.alcanceServicios.split(/\r?\n/).filter(line => line.trim() !== "");
    const alcanceListItems = alcanceLines.map(line => `<li class="ml-6 list-disc">${escapeHtml(line.trim())}</li>`).join('');
    const serviciosExcluidosLines = data.serviciosExcluidos.split(/\r?\n/).filter(l => l.trim() !== "");
    const excluidosListItems = serviciosExcluidosLines.map(line => `<li class="ml-6 list-disc">${escapeHtml(line.trim())}</li>`).join('');

    const serviciosDef = escapeHtml(data.serviciosDesc.trim().replace(/\.$/, ''));
    const representanteFull = escapeHtml(`${data.saludo} ${data.nombreRepresentante}`);
    const domicilioCompleto = escapeHtml(`${data.domicilio}, ${data.ciudad}, ${data.pais}`);
    const idCompleto = escapeHtml(`${data.idTipo} ${data.idNumero}`);
    const mesNombre = lang === 'es' ? data.mesLargo : data.mesLargoEn;
    
    const fechaLargaTexto = `${t.datePrefix} ${data.diaLargo} ${t.dateDay} ${mesNombre} ${t.dateOf} ${data.anoLargo}`;
    const ipItems = data.propiedadItems.trim() !== "" ? data.propiedadItems : "sistemas, diseños 2D/3D, desarrollos";

    // Textos de definiciones y principios (también traducibles)
    const confidentialityDef = lang === 'es' 
        ? "Toda información técnica, operativa, financiera, personal, estratégica, de infraestructura o procesos del CLIENTE y de los clientes del CLIENTE, incluyendo planos, modelos y diseños, datos personales, accesos, credenciales, configuraciones, bases de datos, documentación funcional, código fuente, reportes y logs, propiedad intelectual o normativa de privacidad."
        : "Any technical, operational, financial, personal, strategic, infrastructure or process information of the CLIENT and of the CLIENT's customers, including but not limited to drawings, models and designs, personal data, accesses, credentials, configurations, databases, functional documentation, source code, reports and logs, intellectual property or privacy regulations.";
    
    const servicesDefText = lang === 'es'
        ? `Actividades ejecutadas por <strong>EL PRESTADOR</strong> que incluyen: <strong>${serviciosDef}</strong>.`
        : `Activities carried out by <strong>THE PROVIDER</strong> including: <strong>${serviciosDef}</strong>.`;

    const principlesList = lang === 'es' ? [
        "<strong>Confidencialidad:</strong> La información del <strong>CLIENTE</strong> será protegida de accesos no autorizados.",
        "<strong>Integridad:</strong> Los datos se mantendrán completos y exactos.",
        "<strong>Disponibilidad:</strong> Los servicios y datos garantizarán niveles operativos acordados.",
        "<strong>Legalidad y Protección de Datos:</strong> Cumplimiento de Ley 25.326 y normativa vigente."
    ] : [
        "<strong>Confidentiality:</strong> <strong>CLIENT</strong> information will be protected from unauthorized access.",
        "<strong>Integrity:</strong> Data will remain complete and accurate.",
        "<strong>Availability:</strong> Services and data will ensure agreed operational levels.",
        "<strong>Legality and Data Protection:</strong> Compliance with Law 25.326 and current regulations."
    ];

    const obligationsList = lang === 'es' ? [
        "Confidencialidad estricta: No divulgar, copiar ni utilizar información del <strong>CLIENTE</strong> para fines distintos a los servicios contratados. Acuerdos individuales con su personal y subcontratistas.",
        "Gestión de accesos y credenciales: utilizar credenciales autorizadas, no almacenar claves en texto plano y revocar accesos de personal desvinculado de forma inmediata.",
        "Seguridad en trabajo remoto: canales cifrados (VPN, HTTPS, TLS), equipos administrados con antivirus, firewall y actualizaciones.",
        "Protección de datos: no transferir datos a terceros sin autorización, controles de backup y recuperación, no alojar datos en entornos inseguros.",
        "Registro y trazabilidad: mantener logs, tickets, reportar incidentes de seguridad en máximo 24 horas.",
        "Subcontratistas: cualquier tercero deberá ser aprobado por <strong>EL CLIENTE</strong> y suscribir este mismo acuerdo."
    ] : [
        "Strict confidentiality: Not to disclose, copy or use <strong>CLIENT</strong> information for purposes other than the contracted services. Maintain individual confidentiality agreements with all personnel and subcontractors.",
        "Access and credential management: use only authorized credentials, do not store passwords in plain text, and immediately revoke access for disassociated personnel.",
        "Remote work security: encrypted channels (VPN, HTTPS, TLS), managed equipment with antivirus, firewall and update policies.",
        "Data protection: do not transfer data to third parties without authorization, implement backup and recovery controls, do not host data in unsafe environments.",
        "Logging and traceability: maintain evidence of relevant activities (logs, tickets, interventions). Report unauthorized access or security incidents within 24 hours.",
        "Subcontractors: any third party must be approved by <strong>THE CLIENT</strong> and adhere to this same agreement."
    ];

    const clientObligationsText = lang === 'es'
        ? "Proveer información, accesos y documentación necesaria; notificar cambios que afecten los sistemas; mantener interlocutor designado."
        : "Provide necessary information, access and documentation; notify changes affecting systems; maintain a designated contact for requirement validation.";

    const ipText = lang === 'es'
        ? `Todos los <strong>${escapeHtml(ipItems)}</strong> y documentación provistos por <strong>EL PRESTADOR</strong> seguirán siendo de su propiedad intelectual. La información del <strong>CLIENTE</strong> almacenada dentro de dichos sistemas seguirá siendo propiedad exclusiva del <strong>CLIENTE</strong>.`
        : `All <strong>${escapeHtml(ipItems)}</strong> and documentation provided by <strong>THE PROVIDER</strong> will remain its intellectual property. The <strong>CLIENT</strong>'s information stored within such systems will remain the exclusive property of the <strong>CLIENT</strong>.`;

    const incidentText = lang === 'es'
        ? `Conforme a <strong>ISO 27035</strong> y estándares <strong>TISAX</strong>: Todo incidente que afecte datos del <strong>CLIENTE</strong> deberá reportarse dentro de las <strong>primeras 24 horas</strong>. <strong>EL PRESTADOR</strong> colaborará en la mitigación, análisis de causa raíz y remediación.`
        : `According to <strong>ISO 27035</strong> and <strong>TISAX</strong> standards: Any incident affecting <strong>CLIENT</strong> data must be reported within the <strong>first 24 hours</strong>. <strong>THE PROVIDER</strong> will cooperate in mitigation, root cause analysis and remediation actions.`;

    const termText = lang === 'es'
        ? `Este acuerdo tiene vigencia por <strong>tiempo indeterminado</strong> desde su firma y mientras dure la relación comercial. Las obligaciones de confidencialidad continúan durante <strong>5 (cinco) años</strong> posteriores a la finalización de la relación comercial.`
        : `This agreement is valid for an <strong>indefinite term</strong> from its signature and for as long as the commercial relationship lasts. Confidentiality obligations continue for <strong>5 (five) years</strong> after the termination of the commercial relationship.`;

    const verificationText = lang === 'es'
        ? `<strong>EL PRESTADOR</strong> acepta que <strong>EL CLIENTE</strong> verifique el cumplimiento de este acuerdo mediante el pedido de evidencias, el cuestionario de autoevaluación de seguridad y auditorías con aviso previo razonable, propias o de los clientes de <strong>EL CLIENTE</strong> cuando sus contratos lo exijan.`
        : `<strong>THE PROVIDER</strong> agrees that <strong>THE CLIENT</strong> may verify compliance with this agreement by requesting evidence, a security self-assessment questionnaire and audits with reasonable prior notice, carried out by <strong>THE CLIENT</strong> or by its customers when their contracts so require.`;

    const returnText = lang === 'es'
        ? `Al finalizar la relación o a pedido de <strong>EL CLIENTE</strong>, <strong>EL PRESTADOR</strong> devolverá o destruirá de forma segura toda la Información Confidencial y sus copias, en cualquier soporte, dentro de los 10 (diez) días hábiles, y lo confirmará por escrito. Si por obligación legal debe conservar alguna copia, la seguirá protegiendo según este acuerdo.`
        : `Upon termination of the relationship or at <strong>THE CLIENT</strong>'s request, <strong>THE PROVIDER</strong> shall securely return or destroy all Confidential Information and its copies, on any medium, within 10 (ten) business days, and confirm it in writing. If it must keep a copy by legal obligation, it shall continue to protect it under this agreement.`;

    const terminationText = lang === 'es'
        ? `Cualquiera de las partes podrá rescindir este acuerdo mediante notificación fehaciente con 30 días de anticipación. Las obligaciones de confidencialidad no se extinguen.`
        : `Either party may terminate this agreement by written notice with 30 days in advance. However, confidentiality obligations do not cease.`;

    const jurisdictionText = lang === 'es'
        ? `Las partes se someten a la jurisdicción de los Tribunales Ordinarios de la Provincia de Córdoba (Argentina), renunciando a cualquier otro fuero.`
        : `The parties submit to the jurisdiction of the Ordinary Courts of the Province of Córdoba (Argentina), waiving any other jurisdiction.`;

    const addressesText = lang === 'es'
        ? `Los domicilios declarados en el encabezado serán válidos para notificaciones, salvo modificación notificada fehacientemente.`
        : `The addresses stated in the header will be valid for notifications, except for modification notified in writing.`;

    // HTML completo. Cada cláusula va en un <section class="nda-section"> (deja un espacio entre
    // punto y punto) y el bloque de firmas en un .keep-together, que el PDF nunca parte entre hojas.
    const sec = (title, body) => `<section class="nda-section">\n<h2>${title}</h2>\n${body}\n</section>`;
    return `
        <div class="text-xs text-right text-gray-500 mb-2">${t.headerBadge}</div>
        <h1 class="text-2xl font-bold text-center mb-4">${t.title}</h1>
        <p class="text-center text-sm mb-4">${t.betweenParties} <strong>Prodismo SRL</strong> ${t.and} <strong>${escapeHtml(data.proveedor)}</strong><br> (${t.headerBadge})</p>

        ${sec(t.partiesTitle, `<p>${t.partiesParagraph
            .replace('%CLIENTE%', escapeHtml(data.nombreResponsable))
            .replace('%CARGO%', escapeHtml(data.cargoFirmante))
            .replace('%PROVEEDOR%', escapeHtml(data.proveedor))
            .replace('%REPRESENTANTE%', representanteFull)
            .replace('%ID%', idCompleto)
            .replace('%DOMICILIO%', domicilioCompleto)
        }</p>`)}

        ${sec(t.objectTitle, `<p>${t.objectPurpose}</p>
        <ul class="list-disc ml-8 space-y-1">
            ${t.objectPoints.map(point => `<li>${point}</li>`).join('')}
        </ul>
        <p class="mt-1">${t.objectApplicability}</p>`)}

        ${sec(t.definitionsTitle, `<p>${t.confidentialityLabel} ${confidentialityDef}</p>
        <p>${t.coveredLabel} ${escapeHtml(data.informacionCubierta)}.</p>
        <p>${t.projectLabel} ${escapeHtml(data.proyecto)}.</p>
        <p>${t.servicesLabel} ${servicesDefText}</p>`)}

        ${sec(t.securityPrinciplesTitle, `<p>${t.providerCommitPrinciples}</p>
        <ul class="list-disc ml-8">${principlesList.map(p => `<li>${p}</li>`).join('')}</ul>`)}

        ${sec(t.obligationsTitle, `<p>${t.providerCommitObligations}</p>
        <ul class="list-disc ml-8">${obligationsList.map(o => `<li>${o}</li>`).join('')}</ul>`)}

        ${sec(t.clientObligationsTitle, `<p>${clientObligationsText}</p>`)}

        ${sec(t.scopeTitle, `<p>${t.providerWillProvide}</p>
        ${alcanceListItems ? `<ul class="list-disc ml-8 mb-2">${alcanceListItems}</ul>` : `<p class="ml-4 italic">${t.noServicesDetail}</p>`}
        <h3 class="text-md font-semibold mt-3">${t.excludedSubtitle}</h3>
        ${excluidosListItems ? `<ul class="list-disc ml-8">${excluidosListItems}</ul>` : `<p class="ml-4 italic">${t.noExclusionsDefined}</p>`}`)}

        ${sec(t.ipTitle, `<p>${ipText}</p>`)}
        ${sec(t.incidentTitle, `<p>${incidentText}</p>`)}
        ${sec(t.verificationTitle, `<p>${verificationText}</p>`)}
        ${sec(t.returnTitle, `<p>${returnText}</p>`)}
        ${sec(t.termTitle, `<p>${termText}</p>`)}
        ${sec(t.terminationTitle, `<p>${terminationText}</p>`)}
        ${sec(t.jurisdictionTitle, `<p>${jurisdictionText}</p>`)}
        ${sec(t.addressesTitle, `<p>${addressesText}</p>`)}

        <div class="signature-block keep-together mt-8 pt-4 border-t border-gray-300">
            <p class="text-center">${t.signatureText} ${fechaLargaTexto}.</p>
            <div class="signature-row">
                <div class="signature-box">
                    <div class="font-bold">${t.clientLabel}</div>
                    <div class="signature-space"></div>
                    <div class="signature-line"></div>
                    <div class="text-xs text-gray-500">${t.signatureLabel}</div>
                    <div class="mt-1">${escapeHtml(data.nombreResponsable)}</div>
                    <div class="text-sm">${t.clientRole.replace('%CARGO%', escapeHtml(data.cargoFirmante))}</div>
                    <div class="text-xs text-gray-500">${t.dateLabel}: ${escapeHtml(data.fechaCorta)}</div>
                </div>
                <div class="signature-box">
                    <div class="font-bold">${escapeHtml(data.proveedor)}</div>
                    <div class="signature-space"></div>
                    <div class="signature-line"></div>
                    <div class="text-xs text-gray-500">${t.signatureLabel}</div>
                    <div class="mt-1">${representanteFull}</div>
                    <div class="text-sm">${t.providerRole}</div>
                    <div class="text-xs text-gray-500">${idCompleto}</div>
                </div>
            </div>
            <p class="text-xs text-center text-gray-500 mt-6">${t.footerNote}</p>
        </div>
    `;
}

// ---------- Gestión de estado y campos ----------
const fields = {
    proveedor: document.getElementById('proveedor'),
    saludo: document.getElementById('saludo'),
    nombreRepresentante: document.getElementById('nombreRepresentante'),
    idTipo: document.getElementById('idTipo'),
    idNumero: document.getElementById('idNumero'),
    domicilio: document.getElementById('domicilio'),
    ciudad: document.getElementById('ciudad'),
    pais: document.getElementById('pais'),
    serviciosDesc: document.getElementById('serviciosDesc'),
    alcanceServicios: document.getElementById('alcanceServicios'),
    serviciosExcluidos: document.getElementById('serviciosExcluidos'),
    propiedadItems: document.getElementById('propiedadItems'),
    nombreResponsable: document.getElementById('nombreResponsable'),
    cargoFirmante: document.getElementById('cargoFirmante'),
    informacionCubierta: document.getElementById('informacionCubierta'),
    proyecto: document.getElementById('proyecto'),
    fechaAcuerdo: document.getElementById('fechaAcuerdo')
};

// Obtener objeto de datos actual (incluye transformación de fecha)
function getCurrentData() {
    const fechaRaw = fields.fechaAcuerdo.value;
    const { diaLargo, mesLargo, mesLargoEn, anoLargo, fechaCorta } = parseFechaAcuerdo(fechaRaw);

    return {
        proveedor: fields.proveedor.value,
        saludo: fields.saludo.value,
        nombreRepresentante: fields.nombreRepresentante.value,
        idTipo: fields.idTipo.value,
        idNumero: fields.idNumero.value,
        domicilio: fields.domicilio.value,
        ciudad: fields.ciudad.value,
        pais: fields.pais.value,
        serviciosDesc: fields.serviciosDesc.value,
        alcanceServicios: fields.alcanceServicios.value,
        serviciosExcluidos: fields.serviciosExcluidos.value,
        propiedadItems: fields.propiedadItems.value,
        diaLargo: diaLargo,
        mesLargo: mesLargo,
        mesLargoEn: mesLargoEn,
        anoLargo: anoLargo,
        fechaCorta: fechaCorta,
        nombreResponsable: fields.nombreResponsable.value,
        cargoFirmante: fields.cargoFirmante ? fields.cargoFirmante.value : '',
        informacionCubierta: fields.informacionCubierta ? fields.informacionCubierta.value : '',
        proyecto: fields.proyecto ? fields.proyecto.value : ''
    };
}

function updatePreview() {
    const data = getCurrentData();
    const htmlContent = generateContractHTML(data, currentLang);
    const previewDiv = document.getElementById('previewContainer');
    if (previewDiv) previewDiv.innerHTML = htmlContent;
}

translateBtn.addEventListener('click', () => {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    translateBtn.innerHTML = currentLang === 'es' 
        ? '<i class="fas fa-language"></i> Traducir a Inglés' 
        : '<i class="fas fa-language"></i> Ver en Español';
    updatePreview();
});

// Suscribir eventos
for (let key in fields) {
    if (fields[key]) {
        fields[key].addEventListener('input', updatePreview);
        fields[key].addEventListener('change', updatePreview);
    }
}

// Restaurar valores por defecto (incluyendo fecha)
function resetToExample() {
    currentLang = 'es';
    translateBtn.innerHTML = '<i class="fas fa-language"></i> Traducir a Inglés';

    fields.proveedor.value = "[Razón social del proveedor]";
    fields.saludo.value = "Ing.";
    fields.nombreRepresentante.value = "[Nombre y apellido]";
    fields.idTipo.value = "DNI";
    fields.idNumero.value = "[Número]";
    fields.domicilio.value = "[Domicilio]";
    fields.ciudad.value = "Córdoba";
    fields.pais.value = "Argentina";
    fields.serviciosDesc.value = "Provisión y operación de software (SaaS u On-Premise), soporte técnico, mantenimiento evolutivo, monitoreo y gestión de incidentes.";
    fields.alcanceServicios.value = "Soporte Técnico 24/7\nMesa de ayuda\nAtención remota y presencial\nMantenimiento Evolutivo y Correctivo\nActualizaciones y despliegue de nuevas versiones";
    fields.serviciosExcluidos.value = "Desarrollo de sistemas no contratados\nTareas fuera de alcance sin orden de servicio\nIntervención sobre infraestructura de terceros sin autorización";
    fields.propiedadItems.value = "[Ítems propios del proveedor, si los hay]";
    fields.nombreResponsable.value = "[Nombre del gerente que firma]";
    if (fields.cargoFirmante) fields.cargoFirmante.value = "Gerente de Compras";
    if (fields.informacionCubierta) fields.informacionCubierta.value = "Planos y modelos CAD 2D/3D, layouts, especificaciones técnicas, ofertas y órdenes de compra";
    if (fields.proyecto) fields.proyecto.value = "[Cliente / proyecto o servicio]";
    fields.fechaAcuerdo.value = getCurrentDateString();
    updatePreview();
}

document.getElementById('resetBtn').addEventListener('click', resetToExample);
document.getElementById('backBtn').addEventListener('click', () => window.history.back());

// ---------- Generación de PDF ----------
// El contrato se dibuja con html2canvas y se corta en hojas A4 solo en los espacios entre bloques
// (títulos, párrafos, ítems de lista y el bloque de firmas), así ningún bloque queda partido
// entre dos hojas. Los títulos se mantienen con el bloque siguiente. El encabezado y el pie se
// dibujan con jsPDF en todas las hojas, con el número de página.

const PDF_RENDER_WIDTH_PX = 760;   // ancho fijo de render: el corte de páginas no depende de la pantalla
const PDF_SCALE = 2;               // resolución de la captura (1.5 a 3)
const PDF_MARGINS = { top: 26, bottom: 20, left: 15, right: 15 }; // mm; arriba y abajo dejan lugar al encabezado y al pie

// Bloques que no se pueden cortar, con su posición (px) dentro del contenedor
function collectPdfBlocks(root) {
    const rootTop = root.getBoundingClientRect().top;
    const blocks = [];
    root.querySelectorAll('h1, h2, h3, p, li, .keep-together').forEach(el => {
        const keepParent = el.parentElement ? el.parentElement.closest('.keep-together') : null;
        if (keepParent && root.contains(keepParent)) return;   // ya cubierto por su bloque
        if (el.tagName === 'P' && el.closest('li')) return;
        const r = el.getBoundingClientRect();
        if (r.height === 0) return;
        blocks.push({
            top: r.top - rootTop,
            bottom: r.bottom - rootTop,
            keepWithNext: /^H[1-3]$/.test(el.tagName)
        });
    });
    return blocks.sort((a, b) => a.top - b.top);
}

// Devuelve los cortes [{start, end}] en px; cada hoja tiene como máximo pagePx de alto
function paginatePdf(blocks, totalPx, pagePx) {
    const slices = [];
    let start = 0;
    for (let i = 0; i < blocks.length; i++) {
        if (blocks[i].bottom - start <= pagePx) continue;
        // El bloque no entra: cortar antes de él (y antes del título que lo precede)
        let j = i;
        while (j > 0 && blocks[j - 1].keepWithNext && blocks[j - 1].top > start + 1) j--;
        const prevBottom = j > 0 ? blocks[j - 1].bottom : 0;
        // Cortar en el espacio en blanco entre el bloque anterior y este, sin pasar el alto de la hoja
        let cut = Math.max(prevBottom, Math.min(blocks[j].top - 2, start + pagePx));
        if (cut <= start + 1) {
            // Bloque más alto que una hoja: única situación en que se corta
            cut = start + pagePx;
            j = i;
        }
        slices.push({ start, end: cut });
        start = cut;
        i = j - 1;
    }
    while (totalPx - start > pagePx) { slices.push({ start, end: start + pagePx }); start += pagePx; }
    if (totalPx - start > 1) slices.push({ start, end: totalPx });
    return slices;
}

// Encabezado y pie en todas las hojas
function drawPdfHeaderFooter(doc, lang, generatedAt) {
    const W = doc.internal.pageSize.getWidth();
    const H = doc.internal.pageSize.getHeight();
    const m = PDF_MARGINS;
    const total = doc.getNumberOfPages();
    const subtitle = lang === 'es'
        ? 'F612-IT-2 Rev. 1 · Acuerdo de Confidencialidad y Cláusulas de Seguridad'
        : 'F612-IT-2 Rev. 1 · Non Disclosure Agreement and Security Clauses';
    const footerLeft = lang === 'es'
        ? `Prodismo SRL · F612-IT-2 · Documento generado el ${generatedAt}`
        : `Prodismo SRL · F612-IT-2 · Document generated on ${generatedAt}`;
    for (let i = 1; i <= total; i++) {
        doc.setPage(i);
        // Encabezado
        doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(30, 58, 138);
        doc.text('PRODISMO SRL', m.left, 12);
        doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(44, 62, 80);
        doc.text('NDA · TISAX (AL2) · ISO/IEC 27001:2022', W - m.right, 12, { align: 'right' });
        doc.setDrawColor(30, 58, 138); doc.setLineWidth(0.6);
        doc.line(m.left, 14.5, W - m.right, 14.5);
        doc.setTextColor(75, 85, 99);
        doc.text(subtitle, m.left, 19);
        // Pie
        doc.setDrawColor(204, 204, 204); doc.setLineWidth(0.2);
        doc.line(m.left, H - 13, W - m.right, H - 13);
        doc.setFontSize(8); doc.setTextColor(75, 85, 99);
        doc.text(footerLeft, m.left, H - 8.5);
        doc.text(lang === 'es' ? `Página ${i} de ${total}` : `Page ${i} of ${total}`, W - m.right, H - 8.5, { align: 'right' });
    }
}

async function generatePDF() {
    if (!document.getElementById('previewContainer')) return;

    const dataActual = getCurrentData();
    const proveedorName = dataActual.proveedor.replace(/\s/g, '_');
    const fechaCortaFile = dataActual.fechaCorta.replace(/\//g, '-');
    const filename = `Acuerdo_Confidencialidad_${proveedorName}_${fechaCortaFile}.pdf`;
    const lang = currentLang;
    const generatedAt = new Date().toLocaleString('es-AR', {
        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    // Contenedor fuera de pantalla con los mismos estilos que la vista previa
    const tempDiv = document.createElement('div');
    tempDiv.className = 'contract-preview pdf-render';
    Object.assign(tempDiv.style, {
        position: 'absolute', left: '-10000px', top: '0',
        width: PDF_RENDER_WIDTH_PX + 'px', padding: '0', margin: '0',
        backgroundColor: 'white', fontFamily: "'Times New Roman', 'Georgia', serif"
    });
    tempDiv.innerHTML = generateContractHTML(dataActual, lang);
    document.body.appendChild(tempDiv);

    const btn = document.getElementById('generarPdfBtn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Generando PDF...';
    btn.disabled = true;

    try {
        Swal.fire({
            title: 'Generando PDF',
            text: 'Por favor espere, el documento se está preparando...',
            allowOutsideClick: false,
            didOpen: () => { Swal.showLoading(); }
        });
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
        await new Promise(resolve => setTimeout(resolve, 300));

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
        const pageW = doc.internal.pageSize.getWidth();
        const pageH = doc.internal.pageSize.getHeight();
        const imgWidthMm = pageW - PDF_MARGINS.left - PDF_MARGINS.right;
        const pxPerMm = PDF_RENDER_WIDTH_PX / imgWidthMm;
        const pagePx = Math.floor((pageH - PDF_MARGINS.top - PDF_MARGINS.bottom) * pxPerMm);

        const blocks = collectPdfBlocks(tempDiv);
        const canvas = await html2canvas(tempDiv, {
            scale: PDF_SCALE,
            backgroundColor: '#ffffff',
            logging: false,
            useCORS: false,
            windowWidth: 1280   // aplica el diseño de escritorio (firmas lado a lado)
        });
        const totalPx = canvas.height / PDF_SCALE;
        const slices = paginatePdf(blocks, totalPx, pagePx);

        slices.forEach((s, idx) => {
            if (idx > 0) doc.addPage();
            const hPx = s.end - s.start;
            const part = document.createElement('canvas');
            part.width = canvas.width;
            part.height = Math.ceil(hPx * PDF_SCALE);
            const ctx = part.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, part.width, part.height);
            ctx.drawImage(canvas, 0, Math.floor(s.start * PDF_SCALE), canvas.width, part.height, 0, 0, canvas.width, part.height);
            doc.addImage(part.toDataURL('image/jpeg', 0.92), 'JPEG', PDF_MARGINS.left, PDF_MARGINS.top, imgWidthMm, hPx / pxPerMm);
        });

        drawPdfHeaderFooter(doc, lang, generatedAt);
        doc.save(filename);

        Swal.close();
        await Swal.fire({
            icon: 'success',
            title: 'PDF generado correctamente',
            text: `El archivo "${filename}" se ha descargado.`,
            confirmButtonColor: '#1e3a8a'
        });
    } catch (err) {
        console.error("Error PDF:", err);
        Swal.close();
        await Swal.fire({
            icon: 'error',
            title: 'Error al generar el PDF',
            text: 'Ocurrió un problema inesperado. Intente nuevamente.',
            confirmButtonColor: '#d33'
        });
    } finally {
        if (document.body.contains(tempDiv)) document.body.removeChild(tempDiv);
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

document.getElementById('generarPdfBtn').addEventListener('click', generatePDF);

// Inicializar vista previa
resetToExample();