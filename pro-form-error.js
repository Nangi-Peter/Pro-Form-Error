function simulateProcurementErrors() {
  const red = '\x1b[31m';
  const yellow = '\x1b[33m';
  const reset = '\x1b[0m';

  console.log("\n=== Procurement Form Error Simulation ===\n");

  console.log(`${red}✗ Vendor name is required.${reset}`);
  console.log(`${red}✗ Quantity must be a numeric value.${reset}`);
  console.log(`${red}✗ Purchase order number must follow format PO-XXX.${reset}`);
  console.log(`${yellow}⚠ Total cost does not match calculated value.${reset}`);
  console.log(`${red}✗ Approval required from procurement manager.${reset}`);
}

simulateProcurementErrors();
