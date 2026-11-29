-- Anonymous counts of outbound AI chat handoffs. Dates are America/Detroit.
CREATE TABLE IF NOT EXISTS public.ai_provider_daily (
 day date NOT NULL,
 provider text NOT NULL CHECK (provider IN ('chatgpt','claude','gemini')),
 opens bigint NOT NULL DEFAULT 0 CHECK (opens>=0),
 PRIMARY KEY (day,provider)
);

-- Private ranking in the AIBin database. Includes supported providers with zero opens.
CREATE OR REPLACE VIEW public.ai_provider_leaderboard AS
WITH providers(provider) AS (VALUES ('chatgpt'),('claude'),('gemini')),
bounds AS (SELECT (now() AT TIME ZONE 'America/Detroit')::date AS today)
SELECT p.provider,
 COALESCE(sum(d.opens) FILTER(WHERE d.day=b.today),0)::bigint AS opens_today,
 COALESCE(sum(d.opens) FILTER(WHERE d.day BETWEEN b.today-6 AND b.today),0)::bigint AS opens_last_7_days,
 COALESCE(sum(d.opens) FILTER(WHERE d.day BETWEEN b.today-29 AND b.today),0)::bigint AS opens_last_30_days,
 COALESCE(sum(d.opens),0)::bigint AS opens_all_time
FROM providers p CROSS JOIN bounds b LEFT JOIN public.ai_provider_daily d ON d.provider=p.provider
GROUP BY p.provider
ORDER BY opens_last_30_days DESC,opens_all_time DESC,p.provider;

COMMENT ON TABLE public.ai_provider_daily IS 'Aggregate outbound AI chat opens; no prompt text, URLs, client identifiers or conversations. Not a measure of unique users or tasks executed.';
