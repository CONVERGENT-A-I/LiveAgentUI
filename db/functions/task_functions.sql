-- Calculate task progress
CREATE OR REPLACE FUNCTION calculate_task_progress(task_id UUID)
RETURNS INTEGER AS $$
DECLARE
    total_docs INTEGER;
    completed_docs INTEGER;
BEGIN
    SELECT 
        COUNT(*),
        COUNT(*) FILTER (WHERE status = 'completed')
    INTO total_docs, completed_docs
    FROM public.documents
    WHERE task_id = $1;
    
    RETURN CASE 
        WHEN total_docs > 0 THEN (completed_docs * 100 / total_docs)
        ELSE 0
    END;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER; 