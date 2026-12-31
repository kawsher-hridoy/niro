# AI provider contract

Niro uses AI to extract information, explain a report in Bangla, and flag concerns for a clinician. **It must not diagnose, prescribe, or tell a patient to change a dose.** A passing policy check is not proof that an explanation is correct.

## Provider selection

The [provider factory and typed responses](../../niro/backend/ai/provider.py) define the interface. [Settings](../../niro/backend/config.py) select the implementation through `AI_PROVIDER`.

| Provider | Behavior | What it can demonstrate |
|---|---|---|
| [`demo`](../../niro/backend/ai/demo.py) | Matches bundled lab PNGs by hash and returns fixture values. Restricted to `dev` and `test`. | Repeatable upload, analysis, chat, trends, and doctor review without network inference. It cannot measure model quality. |
| [`azure`](../../niro/backend/ai/azure.py) | Sends supported images or rendered PDF pages to the configured Azure OpenAI deployment. | Live inference on synthetic documents. Requires a separate [configuration](../dev-setup.md#4-configure-live-inference) and may incur charges. |

## Operations

| Method | Caller | Result |
|---|---|---|
| `analyze_document` | [Analysis route](../../niro/backend/api/routers/analyses.py) | `DocumentAnalysis`: structured observations, report metadata, Bangla explanation, flags, and questions. The caller can include a question and up to three recent analyses. |
| `chat_about_analysis` | [Report chat](../../niro/backend/api/routers/chat.py) | `ChatReply`: an answer grounded in the stored analysis and conversation. The demo supports one [sample question](../demo/local-tour.md#accounts). |
| `prepare_case_summary` | [Doctor case](../../niro/backend/api/routers/doctor.py) | `CaseSummary`: a summary of the target analysis and supplied history for clinician review. |

Azure receives images, not PDF bytes. Only the first five pages of a PDF are rendered at 200 DPI. See [PDF handling](../architecture/api-surface.md#pdf-handling). Keep prompt versions with the [prompt definitions](../../niro/backend/ai/prompts.py).

## Output checks

- Both providers call the [Bangla and English policy linter](../../niro/backend/ai/policy.py). It detects specific patterns of prohibited advice, not every unsafe or incorrect statement. Preserve the medical disclaimer wherever the app shows AI output.
- A policy violation during analysis or chat produces an audit event and HTTP 422. An unreadable document during analysis produces `ai.document_unreadable` and HTTP 422.
- For an analysis with confidence below `0.5`, the API sets `recommend_human_review`. Confidence is not a calibrated probability of clinical accuracy. The demo uses fixed values.
- Record every AI call through the [audit service](../../niro/backend/services/audit.py). Use identifiers, model metadata, and hashes rather than report content or conversation text. See [audit logging](audit-logging.md).

The [provider tests](../../niro/backend/tests/test_demo.py) exercise policy examples, fixture rejection, and the PDF page cap. The [workflow tests](../../niro/backend/tests/test_flow.py) check audit hashes and the synthetic record. Neither evaluates live model accuracy.
