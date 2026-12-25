import { execSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import path from "node:path";

const script = path.join(process.cwd(), "scripts/backup-daily.sh");

describe("backup-daily.sh", () => {
  it("passes bash syntax check", () => {
    execSync(`bash -n ${script}`, { stdio: "pipe" });
  });

  it("supports --dry-run", () => {
    const out = execSync(`bash ${script} --dry-run`, {
      encoding: "utf8",
      env: { ...process.env, BACKUP_ROOT: "/tmp/hf-backup-test" },
    });
    expect(out).toContain("[dry-run]");
  });
});