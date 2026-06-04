import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { loadTenantsFromCsv } from "../src/data.js";

describe("CSV parsing", () => {
  it("parses quoted comma values correctly", () => {
    const tempDir = mkdtempSync(join(tmpdir(), "csv-parse-test-"));
    const filePath = join(tempDir, "tenants.csv");

    writeFileSync(
      filePath,
      "id,propertyId,name\n" +
        "t_1,p_1,Normal Name\n" +
        't_2,p_1,"Lastname, Firstname"\n',
      "utf8",
    );

    const tenants = loadTenantsFromCsv(filePath);

    expect(tenants).toHaveLength(2);
    expect(tenants[1]?.name).toBe("Lastname, Firstname");

    rmSync(tempDir, { recursive: true, force: true });
  });
});
