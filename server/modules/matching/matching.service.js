function calculateScore(jobRequirements, candidateSkills) {
  const required = jobRequirements.toLowerCase().split(',').map(s => s.trim());
  const skills   = candidateSkills.toLowerCase().split(',').map(s => s.trim());

  let matches = 0;
  required.forEach(req => {
    if (skills.some(skill => skill.includes(req) || req.includes(skill)))
      matches++;
  });

  return Math.round((matches / required.length) * 100);
}

module.exports = { calculateScore };