ALTER TABLE engagement_events DROP CONSTRAINT IF EXISTS engagement_events_event_type_check;
ALTER TABLE engagement_events ADD CONSTRAINT engagement_events_event_type_check CHECK(event_type IN ('first_visit','return_visit','search_match','search_no_match','create','copy','open_chat','save','share','tool_run','download'));
