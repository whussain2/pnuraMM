// pnuraMM model builder: writes the pnura() call from a few choices. Runs in the browser, sends nothing.
// The same function is run by tools/check_builder.R, which checks that every combination it writes is a valid
// pnura() call (pnura(..., fit = FALSE) on real data).
function pnBuild(c) {
  const col = (x, d) => (x && x.trim()) ? x.trim() : d;
  const data = col(c.data, "mydata"), trait = col(c.trait, "yield"), geno = col(c.geno, "genotype");
  const env = c.env ? col(c.env_col, "environment") : null;
  const rep = c.design !== "none" ? col(c.rep, "rep") : null;
  const block = c.design === "rep_block" ? col(c.block, "block") : null;
  const row = col(c.row, "row"), cl = col(c.col, "col");
  const fixed = [], random = [];
  let error = null;
  if (env) fixed.push(env);
  if (rep) fixed.push(env ? `cross(${env}, ${rep})` : rep);
  if (c.geno_role === "fixed") {
    fixed.push(geno);
  } else {
    const a = [geno];
    if (env && c.pattern) {
      a.push(`across = ${env}`, `pattern = "${c.pattern}"`);
      if (c.pattern === "factor") a.push(`rank = ${c.rank || 1}`);
    }
    if (c.kin === "markers") a.push(`markers = ${col(c.markers, "M")}`);
    if (c.kin === "pedigree") a.push(`pedigree = ${col(c.pedigree, "ped")}`);
    random.push(`${geno} = effect(${a.join(", ")})`);
  }
  if (block) random.push(env ? `block = effect(${block}, within = c(${env}, ${rep}))` : `block = effect(cross(${rep}, ${block}))`);
  if (c.time) {
    error = `units(across = ${col(c.time_col, "day")}, on = ${col(c.unit, "plot")}, pattern = "ar1")`;
  } else if (c.field !== "none") {
    const f = [`row = ${row}`, `col = ${cl}`];
    if (c.field === "ar1_nugget") f.push("nugget = TRUE");
    if (env) f.push(`by = ${env}`);
    error = `field(${f.join(", ")})`;
  } else if (env) {
    error = `units(by = ${env})`;
  }
  const L = [`pnura(`, `  data   = ${data},`, `  trait  = ${trait},`];
  if (c.type && c.type !== "normal") {
    L.push(`  type   = "${c.type}",`);
    if (c.type === "binomial" && c.trials) L.push(`  trials = ${c.trials.trim()},`);
  }
  if (fixed.length) L.push(`  fixed  = list(${fixed.join(", ")}),`);
  if (random.length) L.push(`  random = list(\n    ${random.join(",\n    ")}\n  ),`);
  if (error) L.push(`  error  = ${error},`);
  L[L.length - 1] = L[L.length - 1].replace(/,$/, "");
  L.push(")");
  return "m <- " + L.join("\n");
}
if (typeof module !== "undefined") module.exports = { pnBuild };
