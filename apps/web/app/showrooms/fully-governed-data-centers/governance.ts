export type Request = {
  power: number;
  cooling: number;
  water: number;
};

export type Checks = {
  evidence: boolean;
  authority: boolean;
  standing: boolean;
  prohibited: boolean;
  conflict: boolean;
};

export function invalidateStanding(checks: Checks): Checks {
  return {
    ...checks,
    evidence: false,
    authority: false,
    standing: false,
  };
}

export function determine(request: Request, checks: Checks) {
  const powerMargin = 80 - 68 - request.power;
  const thermalMargin = 70 - 59 - request.cooling;
  const waterMargin = 80 - 50 - request.water;

  const validRequest = [
    request.power,
    request.cooling,
    request.water,
  ].every(v => Number.isInteger(v) && v >= 0);

  const withinEnvelope =
    validRequest &&
    powerMargin >= 0 &&
    thermalMargin >= 0 &&
    waterMargin >= 0;

  const decision = checks.prohibited ? "DENY" :
    checks.conflict ? "ESCALATE" :
    !withinEnvelope ||
    !checks.evidence ||
    !checks.authority ||
    !checks.standing ? "HOLD" : "ALLOW";

  return { powerMargin, thermalMargin, waterMargin, decision };
}
