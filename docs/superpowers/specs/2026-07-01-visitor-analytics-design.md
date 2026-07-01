# Visitor Analytics Design

## Goal

Add Umami Cloud and Microsoft Clarity to the AGI Flow website to cover aggregate traffic analytics and qualitative interaction analysis.

## Integration

- Load both official tracking scripts once from `index.html`.
- Configure Umami Cloud with website ID `8e49880e-4673-46fe-97b6-59196c803482`.
- Configure Microsoft Clarity with project ID `xffvqpx2ms`.
- Keep the integrations independent; neither script calls or configures the other.
- Rely on Umami's built-in SPA navigation tracking. Do not add duplicate route hooks.
- Do not add custom events, user identifiers, or business data in this change.

## Loading Behavior

- Umami uses a deferred external script.
- Clarity uses its official asynchronous loader.
- A failure or blocker affecting one provider must not prevent the application or the other provider from loading.

## Verification

- Add a source-level test that asserts each script and identifier appears exactly once.
- Build the production bundle and confirm both identifiers remain in `dist/index.html`.
- Run the full unit and end-to-end suites.
- Push to GitHub and confirm the Vercel production deployment succeeds.

## Privacy Note

Clarity provides session recordings and heatmaps. The site owner remains responsible for appropriate privacy disclosure, consent configuration, and masking rules for the jurisdictions and audiences served.
