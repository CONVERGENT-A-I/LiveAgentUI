-- Provider policies
CREATE POLICY "Users can view task providers"
    ON public.providers FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.tasks
            WHERE id = providers.task_id
            AND (
                assignee_id = auth.uid()
                OR created_by = auth.uid()
                OR EXISTS (
                    SELECT 1 FROM public.users 
                    WHERE id = auth.uid() 
                    AND role IN ('admin', 'manager')
                )
            )
        )
    );

CREATE POLICY "Users can create providers"
    ON public.providers FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.tasks
            WHERE id = task_id
            AND (assignee_id = auth.uid() OR created_by = auth.uid())
        )
    );

CREATE POLICY "Users can update providers"
    ON public.providers FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM public.tasks
            WHERE id = providers.task_id
            AND (assignee_id = auth.uid() OR created_by = auth.uid())
        )
    );

CREATE POLICY "Users can delete providers"
    ON public.providers FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM public.tasks
            WHERE id = providers.task_id
            AND (assignee_id = auth.uid() OR created_by = auth.uid())
        )
    ); 