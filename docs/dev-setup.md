# Developer setup

Use the local tour for a preloaded patient record and a pending doctor review. Use the Azure configuration for live analysis of synthetic documents. Run commands from the repository root on Linux, macOS, or WSL2.

## 1. Prerequisites

Install Git, Bash, curl, [uv](https://docs.astral.sh/uv/), Node.js 22 or newer with npm, and Docker with Compose v2. Start the Docker engine. The first run needs network access to download packages and images. Allow uv to install Python 3.12 if it is missing.

## 2. Clone

```bash
git clone https://github.com/kawsher-hridoy/niro.git
cd niro
```

## 3. Run the sample tour

```bash
./niro.sh demo
```

No `.env` is required. Open [the demo login](http://localhost:3100/signin/otp) and choose রোগী (patient) or ডাক্তার (doctor). Use `123456` for either account. Use different browser profiles for simultaneous sessions.

The launcher uses a PostgreSQL container on port 55432, FastAPI on 8100, and Next.js on 3100. It creates an isolated environment under `.niro-demo/`. Press `Ctrl+C` to stop the tour before switching to live development in the same checkout. See [local tour details](demo/local-tour.md).

## 4. Configure live inference

Skip this section for the sample tour. Live inference sends data to your configured Azure deployment and can incur charges. Use only synthetic files.

```bash
cp -n .env.example .env
openssl rand -hex 32
```

Set `APP_SECRET` to the random value. Set `AZURE_OPENAI_ENDPOINT`, `AZURE_OPENAI_DEPLOYMENT`, and `AZURE_OPENAI_KEY` for your own vision-capable deployment. Keep `.env` private. See the [configuration reference](env-vars.md).

## 5. Run the development stack

```bash
./niro.sh setup
./niro.sh start
```

Setup creates the backend environment, installs dependencies, migrates PostgreSQL on port 5432, and seeds six fictional doctors. Open [the app](http://localhost:3000), [API health](http://localhost:8000/api/v1/health), or [Swagger UI](http://localhost:8000/docs). Live model access still uses [simulated integrations](mocks.md) for SMS, verification, and payments.

## 6. Inspect and stop

```bash
./niro.sh status
./niro.sh stop --with-db
```

These commands control the live development stack. The sample tour runs in the foreground. See [testing](testing.md) for independent checks that use a disposable database.

## 7. Smoke test

Use a fresh [sample tour](demo/local-tour.md) for this walkthrough.

1. Check [API health](http://127.0.0.1:8100/api/v1/health) for `ok: true`.
2. Sign in as the sample patient.
3. Check the dashboard for the demo label and recent reports.
4. Open `/records` and find the lab reports.
5. Open the 2 April 2026 report.
6. Compare the Bangla explanation with the [source image](../test-reports/10_rahima_2026-04-02.png).
7. Ask `এই রিপোর্টে HbA1c কত?` in the report chat and check for `৬.১%`.
8. Open `/trends/hba1c` and verify the ten dated observations.
9. Compare the direction of the creatinine chart with HbA1c.
10. In a separate browser profile, sign in as the sample doctor.
11. Find the pending request in the doctor inbox.
12. Open the case and compare the available history with the patient record.
13. Return to the patient browser and verify the case view under `/access-log`.
14. Upload a PNG from [test-reports](../test-reports/) as a lab report and confirm the new analysis opens.
