package com.medichannel.realtime;

import com.medichannel.entity.Appointment;
import com.medichannel.entity.UserAccount;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

/** Shared ownership entry point; message delivery is implemented in a later block. */
@Service
public class ChatService {
    private final ChatAccessService chatAccess;

    public ChatService(ChatAccessService chatAccess) {
        this.chatAccess = chatAccess;
    }

    @Transactional(readOnly = true)
    public Appointment authorize(UUID appointmentId, UserAccount actor) {
        return chatAccess.authorize(appointmentId, actor);
    }
}