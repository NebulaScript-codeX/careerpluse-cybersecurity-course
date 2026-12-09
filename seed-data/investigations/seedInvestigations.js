import { InvestigationCase } from '../../Investigation/backend/models/InvestigationCase.js';
import { InvestigationEvidence } from '../../Investigation/backend/models/InvestigationEvidence.js';
import { InvestigationLog } from '../../Investigation/backend/models/InvestigationLog.js';
import { InvestigationIpIntel } from '../../Investigation/backend/models/InvestigationIpIntel.js';
import { investigationScenarios } from './scenariosData.js';

export async function seedInvestigations() {
  for (const scenario of investigationScenarios) {
    const { caseData, evidence, logs, ipIntel } = scenario;

    await InvestigationCase.findOneAndUpdate(
      { caseId: caseData.caseId },
      { $set: caseData },
      { upsert: true, new: true }
    );

    for (const ev of evidence) {
      await InvestigationEvidence.findOneAndUpdate(
        { evidenceId: ev.evidenceId },
        { $set: ev },
        { upsert: true, new: true }
      );
    }

    for (const log of logs) {
      await InvestigationLog.findOneAndUpdate(
        { logId: log.logId },
        { $set: log },
        { upsert: true, new: true }
      );
    }

    for (const ip of ipIntel) {
      await InvestigationIpIntel.findOneAndUpdate(
        { caseId: ip.caseId, ipAddress: ip.ipAddress },
        { $set: ip },
        { upsert: true, new: true }
      );
    }
  }

  console.log(`Seeded ${investigationScenarios.length} Investigation scenarios.`);
}
