// Responsibilities for the experience cards. Repeated resume lines and page markers are omitted.
const experienceDetails = {
    "embrace-pause": [
        "Provided strategic and operational consulting support to the founder throughout the startup and pre-launch phase.",
        "Supported business planning, product development, supplier sourcing, e-commerce preparation, and market launch activities.",
        "Conducted market, competitor, product, and supplier research to inform business decisions.",
        "Coordinated projects involving manufacturers, creatives, suppliers, photographers, and other external partners.",
        "Developed administrative workflows, trackers, documentation, and processes for organized business operations.",
        "Managed project requirements, timelines, quotations, follow-ups, and deliverables across multiple initiatives.",
        "Advised and assisted the founder with practical implementation of business, marketing, e-commerce, and operational initiatives."
    ],
    "dqueens": [
        "Managed and supervised day-to-day laundry operations, staff assignments, and service deadlines.",
        "Oversaw sorting, washing, drying, pressing, folding, and packaging of garments, linens, and other textiles.",
        "Ensured compliance with laundry procedures, industry standards, and health and safety requirements.",
        "Maintained laundry equipment, resolved operating issues, and arranged repairs or maintenance.",
        "Monitored supplies and inventory to keep services running without interruption.",
        "Recruited, trained, scheduled, and supervised staff, including performance evaluations and disciplinary actions.",
        "Guided staff on laundry procedures, equipment use, and safety while promoting teamwork and professional development.",
        "Implemented quality controls and regular inspections to maintain cleaning and presentation standards.",
        "Addressed customer inquiries, concerns, and complaints promptly.",
        "Prepared and monitored the department budget, expenses, and operating costs.",
        "Maintained records and reports on productivity, inventory, maintenance, and staffing; used the data to improve efficiency and reduce expenses."
    ],
    "property-manager": [
        "Managed day-to-day operations of rental units within a private residential property.",
        "Advertised available units and responded to tenant inquiries.",
        "Screened prospective tenants through background checks, references, and requirements, and conducted unit viewings.",
        "Prepared lease agreements and maintained rental documentation.",
        "Collected rent, monitored payments, and kept tenant, contract, and payment records.",
        "Resolved tenant concerns and coordinated maintenance, repairs, and unit upkeep.",
        "Oversaw move-ins, move-outs, and unit inspections."
    ],
    "everyday-nomnom": [
        "Coordinated recruitment from job postings and shortlisting through interviews and onboarding.",
        "Prepared employment contracts and maintained accurate employee records.",
        "Monitored staff performance and attendance, created schedules, and communicated shift changes.",
        "Oversaw daily sales reports, petty cash, and basic bookkeeping.",
        "Managed HR documentation, including disciplinary actions, evaluations, and labor-law compliance.",
        "Developed marketing plans for coffee products and seasonal offerings.",
        "Managed social media content and inquiries and designed basic flyers, posters, and social posts.",
        "Ensured compliance with safety, hygiene, and business regulations."
    ],
    "mang-benta": [
        "Created, formatted, and published website content using WordPress.",
        "Uploaded and managed images in the WordPress media library, optimizing file size and names for website performance.",
        "Kept images aligned with brand guidelines and organized media files for easy access.",
        "Maintained current product specifications and availability.",
        "Managed the website and social media channels, responding promptly to customer and product inquiries.",
        "Worked toward product sales goals and coordinated website updates, digital promotions, and advertisements.",
        "Prepared sold products for shipping and checked quality before customer delivery."
    ],
    "south-east": [
        "Monitored legal requirements, government reporting rules, and industry trends affecting HR policies and compliance.",
        "Prepared directives on equal opportunity, compensation, and benefits, consulting legal counsel when needed.",
        "Coordinated external employee-service suppliers, including temporary staffing and search firms.",
        "Investigated employee relations matters and performed applicant and employee background checks.",
        "Prepared updates and announcements for the Management Committee and responded to policy and program inquiries.",
        "Administered performance reviews for effectiveness, compliance, and equity.",
        "Investigated accidents and prepared reports for insurance carriers.",
        "Prepared separation notices, conducted exit interviews, and recommended ways to reduce absenteeism and turnover.",
        "Drafted memorandums, holiday announcements, and policies; managed disciplinary notices and resolutions with legal support.",
        "Provided management direction and counseling."
    ],
    "informatics": [
        "Implemented international and headquarters operating standards, policies, procedures, and internal controls.",
        "Supervised daily academic, service, and accounting activities and optimized the center’s staff and facilities.",
        "Conducted system audits, corrected deviations, and used feedback to improve quality and customer satisfaction.",
        "Improved student registration, certificate issuance, and student-record administration.",
        "Collected course fees and followed standards for receiving, documenting, and depositing sales collections.",
        "Maintained integrity and accurate documentation in supplier dealings, financial records, student records, and examination results.",
        "Ensured safety and security of people, facilities, and property.",
        "Oversaw academic requirements, course examinations, and related operating standards.",
        "Kept communication flowing between management and staff through meetings and memorandums.",
        "Built a team-oriented workplace through regular communication and team-building efforts."
    ],
    "sytian": [
        "Monitored attendance, prepared timesheets and daily time reports, and maintained employee records.",
        "Implemented the employee handbook and disciplinary procedures, including memorandums.",
        "Supported the CEO with calendar management, expense reports, presentations, and confidential correspondence.",
        "Managed petty cash, prepared expense reports, deposited client checks, and paid company utilities.",
        "Handled sales inquiries by email and phone, sent proposals, maintained databases, and monitored incoming messages.",
        "Researched, prioritized, and followed up on sensitive issues and concerns addressed to the proprietor.",
        "Kept the proprietor informed of upcoming commitments and responsibilities.",
        "Managed daily office operations, built key relationships, and handled conflicting priorities and deadline-driven projects."
    ],
    "cunningham": [
        "Provided administrative support to the Assistant Vice President.",
        "Arranged complex travel plans, itineraries, agendas, and documents for travel-related meetings.",
        "Managed internal and external communications by email, phone, fax, and verbal assignment.",
        "Coordinated with insured parties on inspection dates, times, contacts, and other claim details.",
        "Issued written acknowledgements to insurers and requested policy copies.",
        "Styled and improved claim reports, tracked service-standard compliance, and maintained a case-progress database.",
        "Recorded files, released reports, and issued final reports and billing when cases closed.",
        "Used Peachtree/Sage Accounting for billing."
    ],
    "first-standard": [
        "Received client and branch payments, issued official receipts, and deposited collections intact by the next banking day.",
        "Maintained records of official and provisional receipts assigned to collectors.",
        "Prepared daily cashier reports covering receipts, collections, and deposits.",
        "Safeguarded and deposited postdated checks when due and monitored required deposit periods.",
        "Handled deferred-check requests with branch-manager approval and processed dishonored checks with Accounting.",
        "Maintained custody of loan ledgers and handled the branch petty cash fund.",
        "Monitored cash advances and timely liquidation.",
        "Released branch-issued checks, including loan proceeds, and prepared statements of account for clients."
    ]
};

(() => {
    const dialog = document.getElementById('experience-dialog');
    if (!dialog) return;

    const title = dialog.querySelector('#experience-dialog-title');
    const date = dialog.querySelector('.experience-dialog-date');
    const role = dialog.querySelector('.experience-dialog-role');
    const location = dialog.querySelector('.experience-dialog-location');
    const list = dialog.querySelector('.experience-dialog-list');
    const close = dialog.querySelector('.experience-dialog-close');
    let opener = null;

    document.querySelectorAll('.career-details-button').forEach((button) => {
        button.addEventListener('click', () => {
            const card = button.closest('.career-entry');
            const details = experienceDetails[button.dataset.experience];
            if (!card || !details) return;

            opener = button;
            title.textContent = card.querySelector('h3').textContent;
            date.textContent = card.querySelector('.career-date').textContent;
            role.textContent = card.querySelector('.career-role').textContent;
            const cardLocation = card.querySelector('.career-location');
            location.textContent = cardLocation ? cardLocation.textContent : '';
            location.hidden = !cardLocation;
            list.replaceChildren(...details.map((item) => {
                const li = document.createElement('li');
                li.textContent = item;
                return li;
            }));
            dialog.showModal();
        });
    });

    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => opener?.focus());
})();
