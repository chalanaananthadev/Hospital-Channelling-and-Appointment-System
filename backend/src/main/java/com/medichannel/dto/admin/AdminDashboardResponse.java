package com.medichannel.dto.admin;

public record AdminDashboardResponse(
        long activeDoctors,
        long inactiveDoctors,
        long activeManagers,
        long inactiveManagers,
        long adminAccounts,
        long auditEventsLast24Hours,
        long lockedStaffAccounts
) {
}