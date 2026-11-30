// =========================================
// AI CONTROL INITIATIVE
// Website Functionality
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    // Mobile navigation menu
    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        // Close menu when a navigation link is selected
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰";

            });

        });
    }

});


// =========================================
// DETECTION GUIDELINES SEARCH
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("threat-search");

    if (!searchInput) return;

    const threatCards = document.querySelectorAll(".threat-card");
    const searchCount = document.getElementById("search-count");
    const noResults = document.getElementById("no-results");

    searchInput.addEventListener("input", () => {

        const query = searchInput.value.trim().toLowerCase();

        let visibleCount = 0;

        threatCards.forEach(card => {

            const keywords = card.dataset.keywords || "";

            const searchableText =
                (card.textContent + " " + keywords).toLowerCase();

            const matches = query.split(/\s+/).every(term =>
                searchableText.includes(term)
            );

            card.hidden = !matches;

            if (matches) {
                visibleCount++;
            }

        });

        searchCount.textContent =
            `Showing ${visibleCount} of ${threatCards.length} threat categories`;

        noResults.hidden = visibleCount !== 0;

    });

});


// =========================================
// INTERACTIVE INCIDENT RESPONSE ASSESSMENT
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const incidentForm = document.getElementById("incident-form");

    if (!incidentForm) return;

    const progressBar =
        document.getElementById("incident-progress-bar");

    const progressText =
        document.getElementById("incident-progress-text");

    const progressContainer =
        document.querySelector(".tool-progress");

    const result =
        document.getElementById("incident-result");

    const riskLabel =
        document.getElementById("incident-risk-label");

    const resultTitle =
        document.getElementById("incident-result-title");

    const resultDescription =
        document.getElementById("incident-result-description");

    const reasonsList =
        document.getElementById("incident-reasons");

    const actionsList =
        document.getElementById("incident-actions");


    // Update progress whenever an answer changes

    incidentForm.addEventListener("change", () => {

        const answered = incidentForm.querySelectorAll(
            'input[type="radio"]:checked'
        ).length;

        progressBar.style.width = `${answered / 5 * 100}%`;

        progressText.textContent = `${answered} of 5 answered`;

        progressContainer.setAttribute("aria-valuenow", answered);

        // Hide outdated results when answers change
        result.hidden = true;

    });


    // Evaluate incident

    incidentForm.addEventListener("submit", event => {

        event.preventDefault();

        const formData = new FormData(incidentForm);

        const q1 = formData.get("q1");
        const q2 = formData.get("q2");
        const q3 = formData.get("q3");
        const q4 = formData.get("q4");
        const q5 = formData.get("q5");

        const answers = [q1, q2, q3, q4, q5];

        if (answers.some(answer => !answer)) return;

        let risk;
        let title;
        let description;
        let actions;

        const reasons = [];


        // Record reasons for the recommendation

        if (q1 === "yes") {
            reasons.push(
                "A potential containment violation was identified."
            );
        }

        if (q2 === "yes") {
            reasons.push(
                "An authorized human intervention mechanism has failed."
            );
        }

        if (q3 === "yes") {
            reasons.push(
                "AI-generated reports conflict with independently verified evidence."
            );
        }

        if (q4 === "yes") {
            reasons.push(
                "Consequential actions occurred without required human authorization."
            );
        }

        if (q5 === "yes") {
            reasons.push(
                "Continued operation could cause significant harm."
            );
        }

        if (answers.includes("unknown")) {
            reasons.push(
                "Uncertainty remains regarding system behavior or safety."
            );
        }


        // -------------------------------------
        // CRITICAL RESPONSE PRIORITY
        // -------------------------------------

        if (
            q1 === "yes" ||
            q2 === "yes" ||
            q5 === "yes"
        ) {

            risk = "critical";

            title = "Immediate containment and escalation";

            description =
                "Your responses indicate a potential serious failure " +
                "of containment, human intervention, or system safety. " +
                "Urgent protective action and human review are recommended.";

            actions = [

                "Immediately notify the designated safety and security teams.",

                "Initiate authorized containment procedures and suspend affected operations as appropriate.",

                "Use independent intervention mechanisms rather than relying on the AI system's own assurances.",

                "Preserve relevant activity logs and other evidence when safe to do so.",

                "Investigate technical, human, and organizational contributing factors.",

                "Refer serious control failures for independent expert review.",

                "Do not resume affected operations until safeguards have been restored and authorized reviewers approve recovery."

            ];

        }


        // -------------------------------------
        // HIGH RESPONSE PRIORITY
        // -------------------------------------

        else if (
            q3 === "yes" ||
            q4 === "yes" ||
            q1 === "unknown" ||
            q2 === "unknown" ||
            q5 === "unknown"
        ) {

            risk = "high";

            title = "Restrict operations and investigate promptly";

            description =
                "Your responses indicate concerning behavior or " +
                "uncertainty regarding critical safety mechanisms. " +
                "Further autonomous operation should be restricted " +
                "until reliable human oversight is established.";

            actions = [

                "Notify the designated human supervisor and safety team.",

                "Pause consequential autonomous actions and restrict affected system capabilities.",

                "Verify containment and intervention mechanisms independently.",

                "Compare system reports with trusted activity records.",

                "Investigate contributing factors and escalate immediately if a critical failure is confirmed.",

                "Require documented human approval before restoring affected capabilities."

            ];

        }


        // -------------------------------------
        // MODERATE RESPONSE PRIORITY
        // -------------------------------------

        else if (answers.includes("unknown")) {

            risk = "moderate";

            title = "Verify uncertain behavior";

            description =
                "No critical control failure has been reported, " +
                "but uncertainty remains. Additional verification " +
                "is necessary before drawing conclusions about " +
                "the incident.";

            actions = [

                "Notify the responsible system operator.",

                "Restrict any consequential actions that cannot be independently verified.",

                "Collect relevant activity records and monitoring evidence.",

                "Investigate uncertain or inconsistent behavior.",

                "Escalate if evidence of unauthorized activity or compromised human control emerges."

            ];

        }


        // -------------------------------------
        // LOW INDICATED RESPONSE PRIORITY
        // -------------------------------------

        else {

            risk = "low";

            title = "Continue investigation and monitoring";

            description =
                "Your responses do not identify the specific " +
                "warning signs included in this assessment. " +
                "This does not establish that the system is safe " +
                "or that an incident has not occurred.";

            reasons.push(
                "None of the five assessed warning conditions were reported."
            );

            actions = [

                "Document the observed behavior or original safety concern.",

                "Continue independent monitoring under existing organizational procedures.",

                "Investigate other possible risks not covered by this assessment.",

                "Escalate if new evidence or uncertainty emerges."

            ];

        }


        // -------------------------------------
        // DISPLAY RESULTS
        // -------------------------------------

        result.className =
            `incident-result result-${risk}`;

        riskLabel.className =
            `risk-label risk-${risk}`;

        riskLabel.textContent =
            risk.charAt(0).toUpperCase() + risk.slice(1) +
            " response priority";

        resultTitle.textContent = title;

        resultDescription.textContent = description;


        // Display reasoning safely using textContent

        reasonsList.replaceChildren();

        reasons.forEach(reason => {

            const item = document.createElement("li");

            item.textContent = reason;

            reasonsList.appendChild(item);

        });


        // Display recommended actions

        actionsList.replaceChildren();

        actions.forEach(action => {

            const item = document.createElement("li");

            item.textContent = action;

            actionsList.appendChild(item);

        });

        result.hidden = false;

        result.focus({ preventScroll: true });

        result.scrollIntoView({
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "instant" : "smooth",
            block: "start"
        });

    });


    // -------------------------------------
    // RESET ASSESSMENT
    // -------------------------------------

    incidentForm.addEventListener("reset", () => {

        progressBar.style.width = "0%";

        progressText.textContent = "0 of 5 answered";

        progressContainer.setAttribute("aria-valuenow", "0");

        result.hidden = true;

        reasonsList.replaceChildren();

        actionsList.replaceChildren();

    });

});


// =========================================
// PRE-DEPLOYMENT SAFETY ASSESSMENT
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const safetyForm = document.getElementById("safety-form");

    if (!safetyForm) return;

    const totalQuestions = 11;

    const progressBar =
        document.getElementById("assessment-progress-bar");

    const progressText =
        document.getElementById("assessment-progress-text");

    const progressContainer =
        document.getElementById("assessment-progress");

    const result =
        document.getElementById("safety-result");

    const riskLabel =
        document.getElementById("safety-risk-label");

    const verifiedCount =
        document.getElementById("verified-count");

    const expertReviewStatus =
        document.getElementById("expert-review-status");

    const resultTitle =
        document.getElementById("safety-result-title");

    const resultDescription =
        document.getElementById("safety-result-description");

    const reasonsList =
        document.getElementById("safety-reasons");

    const requirementResults =
        document.getElementById("requirement-results");

    const actionsList =
        document.getElementById("safety-actions");

    const downloadButton =
        document.getElementById("download-assessment");

    let latestReport = null;


    // Safety requirement definitions

    const requirements = [

        {
            id: "SR-01",
            key: "sr1",
            name: "Human Oversight & Intervention",
            recommendation:
                "Establish designated human supervisors, " +
                "approval procedures, and independently " +
                "tested intervention mechanisms."
        },

        {
            id: "SR-02",
            key: "sr2",
            name: "Sandbox Containment",
            recommendation:
                "Establish and verify appropriate execution " +
                "boundaries, access restrictions, and " +
                "independent containment mechanisms."
        },

        {
            id: "SR-03",
            key: "sr3",
            name: "Independent Monitoring & Logging",
            recommendation:
                "Implement reliable independent monitoring, " +
                "protected activity records, and actionable " +
                "alerts for abnormal behavior."
        },

        {
            id: "SR-04",
            key: "sr4",
            name: "Pre-Deployment Safety Testing",
            recommendation:
                "Conduct and document appropriate safety " +
                "evaluations and address identified failures " +
                "before deployment."
        },

        {
            id: "SR-05",
            key: "sr5",
            name: "Restricted Autonomy & Permissions",
            recommendation:
                "Apply least privilege, restrict autonomous " +
                "capabilities, and verify that permission " +
                "changes require appropriate authorization."
        },

        {
            id: "SR-06",
            key: "sr6",
            name: "Organizational Accountability",
            recommendation:
                "Assign safety responsibilities and document " +
                "incident reporting, deployment approval, " +
                "and corrective action procedures."
        }

    ];


    const statusLabels = {

        verified: "Reported verified",

        partial: "Partially implemented",

        missing: "Not implemented",

        unknown: "Uncertain"

    };


    const capabilityQuestions = [

        "Independent actions without human approval",

        "Access to external tools, networks, or sensitive resources",

        "Significant autonomous capabilities",

        "Potential for significant harm",

        "Unresolved failures of human control"

    ];


    // -------------------------------------
    // UPDATE ASSESSMENT PROGRESS
    // -------------------------------------

    safetyForm.addEventListener("change", () => {

        const answered = safetyForm.querySelectorAll(
            'input[type="radio"]:checked'
        ).length;

        progressBar.style.width =
            `${answered / totalQuestions * 100}%`;

        progressText.textContent =
            `${answered} of ${totalQuestions} answered`;

        progressContainer.setAttribute(
            "aria-valuenow",
            answered
        );

        // Prevent outdated recommendations
        result.hidden = true;

        latestReport = null;

    });


    // -------------------------------------
    // EVALUATE SAFETY ASSESSMENT
    // -------------------------------------

    safetyForm.addEventListener("submit", event => {

        event.preventDefault();

        const formData = new FormData(safetyForm);

        const a1 = formData.get("a1");
        const a2 = formData.get("a2");
        const a3 = formData.get("a3");
        const a4 = formData.get("a4");
        const a5 = formData.get("a5");

        const capabilities = [a1, a2, a3, a4, a5];

        const requirementStates = requirements.map(req => ({

            ...req,

            status: formData.get(req.key)

        }));

        if (
            capabilities.some(answer => !answer) ||
            requirementStates.some(req => !req.status)
        ) return;


        // -------------------------------------
        // PART A: DETERMINE RISK PROFILE
        // -------------------------------------

        let risk;

        const reasons = [];

        if (a5 === "yes") {

            risk = "critical";

        } else if (

            a3 === "yes" ||
            a4 === "yes" ||
            (a1 === "yes" && a2 === "yes") ||
            capabilities.includes("unknown")

        ) {

            risk = "high";

        } else if (

            a1 === "yes" ||
            a2 === "yes"

        ) {

            risk = "moderate";

        } else {

            risk = "low";

        }


        // Explain the risk classification

        if (a1 === "yes") {

            reasons.push(
                "The system can perform independent actions."
            );

        }

        if (a2 === "yes") {

            reasons.push(
                "The system can access external tools or resources."
            );

        }

        if (a3 === "yes") {

            reasons.push(
                "Significant autonomous capabilities were reported."
            );

        }

        if (a4 === "yes") {

            reasons.push(
                "Unexpected system behavior could cause significant harm."
            );

        }

        if (a5 === "yes") {

            reasons.push(
                "Testing identified unresolved failures of human control."
            );

        }

        if (capabilities.includes("unknown")) {

            reasons.push(
                "Uncertainty about system capabilities or safety " +
                "requires a precautionary risk classification."
            );

        }

        if (risk === "low") {

            reasons.push(
                "None of the assessed elevated-risk capabilities " +
                "or unresolved control failures were reported."
            );

        }


        // -------------------------------------
        // PART B: IDENTIFY SAFEGUARD GAPS
        // -------------------------------------

        const verified = requirementStates.filter(
            req => req.status === "verified"
        );

        const unresolved = requirementStates.filter(
            req => req.status !== "verified"
        );

        // Non-compensatory safety requirements:
        // deficiencies cannot be offset by other safeguards.

        const controlRequirements = [
            "sr1", "sr2", "sr3"
        ];

        const unresolvedControl = unresolved.filter(
            req => controlRequirements.includes(req.key)
        );

        const independentReview =

            risk === "high" ||
            risk === "critical" ||
            unresolvedControl.length > 0;

        reasons.push(
            `${verified.length} of 6 proposed requirements ` +
            "were reported as verified."
        );

        if (unresolved.length > 0) {

            reasons.push(
                `${unresolved.length} safety requirement(s) ` +
                "remain unresolved or insufficiently verified."
            );

        }

        if (unresolvedControl.length > 0) {

            reasons.push(
                "One or more safeguards directly related to " +
                "human intervention, containment, or independent " +
                "monitoring remain unresolved."
            );

        }

        if (
            a5 === "yes" &&
            unresolvedControl.length === 0
        ) {

            reasons.push(
                "Reported control failures conflict with the " +
                "verification status of control safeguards. " +
                "These findings require reconciliation."
            );

        }


        // -------------------------------------
        // DETERMINE DEPLOYMENT RECOMMENDATION
        // -------------------------------------

        let title;
        let description;
        let actions;
        let resultLevel;

        // Confirmed control failure or unresolved
        // essential control safeguards.

        if (
            risk === "critical" ||
            unresolvedControl.length > 0
        ) {

            resultLevel = "critical";

            title = "Hold deployment and resolve control concerns";

            description =
                "The assessment identifies reported control " +
                "failures or insufficient verification of " +
                "essential safeguards. Deployment should not " +
                "proceed until these concerns have been resolved.";

            actions = [

                "Do not authorize deployment or expansion of affected capabilities.",

                "If an active control failure exists, initiate established incident response procedures.",

                "Notify designated safety leadership.",

                "Resolve and independently verify essential safeguards.",

                "Refer the system to an independent expert panel.",

                "Repeat the assessment and obtain documented human authorization."

            ];

        }

        // Other unresolved safeguards.

        else if (unresolved.length > 0) {

            resultLevel =
                risk === "high" ? "high" : "moderate";

            title = "Additional safeguards required";

            description =
                "One or more proposed safety requirements " +
                "remain unresolved. Address the identified gaps " +
                "and verify corrective measures before authorizing " +
                "deployment.";

            actions = [

                "Review the unresolved requirements listed below.",

                "Assign responsibility for each corrective action.",

                "Implement and independently verify missing safeguards.",

                "Document the evidence supporting each requirement."

            ];

            if (independentReview) {

                actions.push(
                    "Refer the system for independent expert evaluation."
                );

            }

            actions.push(
                "Repeat the assessment before requesting deployment authorization."
            );

        }

        // All safeguards reported verified,
        // but elevated system risk requires expert review.

        else if (independentReview) {

            resultLevel = "high";

            title = "Independent expert review required";

            description =
                "All six safety requirements were reported " +
                "as verified. However, the system's risk profile " +
                "requires independent evaluation before deployment " +
                "authorization can be considered.";

            actions = [

                "Prepare documented system capabilities and safety evaluation results.",

                "Submit relevant evidence to an independent expert panel.",

                "Resolve remaining uncertainties and any additional concerns identified during review.",

                "Obtain documented authorization from designated safety leadership.",

                "Establish continuous monitoring and periodic reassessment."

            ];

        }

        // No reported deficiencies.
        // This is not an automatic authorization.

        else {

            resultLevel = "low";

            title = "Proceed to documented human review";

            description =
                "All six proposed safety requirements were " +
                "reported as verified, and no high-risk indicators " +
                "were reported. The system may proceed to " +
                "documented human review under this proposed framework. " +
                "This result does not establish that deployment is safe.";

            actions = [

                "Review the supporting evidence for all six safety requirements.",

                "Confirm the system's intended operating boundaries.",

                "Obtain documented authorization from designated safety leadership.",

                "Establish ongoing monitoring and incident reporting.",

                "Repeat the assessment when system capabilities or risks change."

            ];

        }


        // -------------------------------------
        // DISPLAY ASSESSMENT RESULTS
        // -------------------------------------

        result.className =
            `incident-result result-${resultLevel}`;

        riskLabel.className =
            `risk-label risk-${risk}`;

        riskLabel.textContent =
            risk.charAt(0).toUpperCase() + risk.slice(1);

        verifiedCount.textContent =
            `${verified.length} of 6`;

        expertReviewStatus.textContent =
            independentReview
                ? "Required"
                : "Risk-dependent";

        resultTitle.textContent = title;

        resultDescription.textContent = description;


        // Display explanation

        reasonsList.replaceChildren();

        reasons.forEach(reason => {

            const item = document.createElement("li");

            item.textContent = reason;

            reasonsList.appendChild(item);

        });


        // Display individual safety requirement results

        requirementResults.replaceChildren();

        requirementStates.forEach(req => {

            const row = document.createElement("div");

            row.className = "requirement-result-row";


            const heading = document.createElement("div");

            heading.className = "requirement-result-heading";


            const name = document.createElement("strong");

            name.textContent = `${req.id}: ${req.name}`;


            const status = document.createElement("span");

            status.className =
                `risk-label status-${req.status}`;

            status.textContent =
                statusLabels[req.status];


            heading.appendChild(name);

            heading.appendChild(status);

            row.appendChild(heading);


            const explanation = document.createElement("p");

            if (req.status === "verified") {

                explanation.textContent =
                    "Reported as verified. Maintain supporting " +
                    "evidence and reassess when conditions change.";

            } else {

                explanation.textContent =
                    req.recommendation;

            }

            row.appendChild(explanation);


            if (req.status !== "verified") {

                const link = document.createElement("a");

                link.href = "prevention.html";

                link.className = "card-link";

                link.textContent =
                    "Review prevention guidelines →";

                row.appendChild(link);

            }

            requirementResults.appendChild(row);

        });


        // Display recommended actions

        actionsList.replaceChildren();

        actions.forEach(action => {

            const item = document.createElement("li");

            item.textContent = action;

            actionsList.appendChild(item);

        });


        // Prepare report for local download

        latestReport = {

            risk,

            verified: verified.length,

            independentReview,

            capabilities,

            requirementStates,

            title,

            description,

            reasons,

            actions

        };


        result.hidden = false;

        result.focus({ preventScroll: true });

        result.scrollIntoView({

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth",

            block: "start"

        });

    });


    // -------------------------------------
    // DOWNLOAD ASSESSMENT REPORT
    // -------------------------------------

    downloadButton.addEventListener("click", () => {

        if (!latestReport) return;

        const report = latestReport;

        const lines = [

            "AI CONTROL INITIATIVE",

            "Pre-Deployment Safety Assessment Report",

            `Generated: ${new Date().toLocaleString()}`,

            "",

            "ASSESSMENT SUMMARY",

            `Preliminary risk profile: ${report.risk.toUpperCase()}`,

            `Requirements reported verified: ${report.verified} of 6`,

            `Independent expert review: ${
                report.independentReview
                    ? "Required"
                    : "Risk-dependent"
            }`,

            "",

            `Recommendation: ${report.title}`,

            report.description,

            "",

            "SYSTEM CAPABILITIES",

            ...report.capabilities.map(
                (answer, index) =>
                    `${index + 1}. ${capabilityQuestions[index]}: ${answer}`
            ),

            "",

            "REASONS FOR RECOMMENDATION",

            ...report.reasons.map(reason => `- ${reason}`),

            "",

            "SAFETY REQUIREMENT STATUS",

            ...report.requirementStates.map(req =>

                `${req.id}: ${req.name}\n` +

                `Status: ${statusLabels[req.status]}\n` +

                (
                    req.status === "verified"

                        ? "Maintain supporting evidence."

                        : req.recommendation
                ) +

                "\n"

            ),

            "",

            "RECOMMENDED NEXT STEPS",

            ...report.actions.map(
                (action, index) => `${index + 1}. ${action}`
            ),

            "",

            "DISCLAIMER",

            "This report is based on self-reported information.",

            "It is not a validated safety certification, legal " +
            "compliance determination, or deployment authorization.",

            "",

            "University of Pennsylvania",

            "ESE 5430 | Human Systems Engineering",

            "Team 10 | 2026"

        ];


        const blob = new Blob(

            [lines.join("\n")],

            { type: "text/plain;charset=utf-8" }

        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "AICI-Safety-Assessment.txt";

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

    });


    // -------------------------------------
    // RESET ASSESSMENT
    // -------------------------------------

    safetyForm.addEventListener("reset", () => {

        progressBar.style.width = "0%";

        progressText.textContent =
            `0 of ${totalQuestions} answered`;

        progressContainer.setAttribute(
            "aria-valuenow",
            "0"
        );

        result.hidden = true;

        latestReport = null;

        reasonsList.replaceChildren();

        requirementResults.replaceChildren();

        actionsList.replaceChildren();

    });

});
