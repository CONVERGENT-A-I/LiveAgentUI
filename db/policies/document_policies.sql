-- Document policies
CREATE POLICY "Users can view task documents"
    ON public.documents
    FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.tasks
            WHERE id = documents.task_id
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

CREATE POLICY "Users can upload documents"
    ON public.documents
    FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.tasks
            WHERE id = documents.task_id
            AND (assignee_id = auth.uid() OR created_by = auth.uid())
        )
    );

CREATE POLICY "Users can update documents"
    ON public.documents
    FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM public.tasks
            WHERE id = documents.task_id
            AND (assignee_id = auth.uid() OR created_by = auth.uid())
        )
    );

CREATE POLICY "Users can delete documents"
    ON public.documents
    FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM public.tasks
            WHERE id = documents.task_id
            AND (assignee_id = auth.uid() OR created_by = auth.uid())
        )
    ); 