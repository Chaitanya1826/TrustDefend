const AuditLog = require('../models/AuditLog');

const logAudit = async (actorId, actionType, description, resourceId = null, ipAddress = null) => {
    try {
        await AuditLog.create({ 
            actor: actorId, 
            actionType, 
            description, 
            resourceId, 
            ipAddress 
        });
    } catch (error) {
        console.error('Audit Log Error:', error);
    }
};

module.exports = { logAudit };
