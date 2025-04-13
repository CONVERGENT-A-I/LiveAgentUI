-- Call policies
CREATE POLICY "Users can view their calls"
    ON public.phone_calls
    FOR SELECT
    USING (
        caller_id = auth.uid()
        OR receiver_id = auth.uid()
        OR EXISTS (
            SELECT 1 FROM public.users
            WHERE id = auth.uid()
            AND role IN ('admin', 'manager')
        )
    );

CREATE POLICY "Users can create calls"
    ON public.phone_calls
    FOR INSERT
    WITH CHECK (caller_id = auth.uid());

CREATE POLICY "Users can update their calls"
    ON public.phone_calls
    FOR UPDATE
    USING (caller_id = auth.uid());

CREATE POLICY "Users can delete their calls"
    ON public.phone_calls
    FOR DELETE
    USING (caller_id = auth.uid());

-- Meeting policies
CREATE POLICY "Users can view their meetings"
    ON public.meetings
    FOR SELECT
    USING (
        organizer_id = auth.uid()
        OR EXISTS (
            SELECT 1 FROM public.meeting_participants
            WHERE meeting_id = meetings.id
            AND user_id = auth.uid()
        )
    );

CREATE POLICY "Users can create meetings"
    ON public.meetings
    FOR INSERT
    WITH CHECK (organizer_id = auth.uid());

CREATE POLICY "Users can update their meetings"
    ON public.meetings
    FOR UPDATE
    USING (organizer_id = auth.uid());

CREATE POLICY "Users can delete their meetings"
    ON public.meetings
    FOR DELETE
    USING (organizer_id = auth.uid()); 