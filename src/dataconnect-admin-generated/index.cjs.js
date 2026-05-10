const { validateAdminArgs } = require('firebase-admin/data-connect');

const connectorConfig = {
  connector: 'default',
  serviceId: 'buildnest2503-service',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

function listAllProjects(dcOrOptions, options) {
  const { dc: dcInstance, options: inputOpts} = validateAdminArgs(connectorConfig, dcOrOptions, options, undefined);
  dcInstance.useGen(true);
  return dcInstance.executeQuery('ListAllProjects', undefined, inputOpts);
}
exports.listAllProjects = listAllProjects;

function allUsers(dcOrOptions, options) {
  const { dc: dcInstance, options: inputOpts} = validateAdminArgs(connectorConfig, dcOrOptions, options, undefined);
  dcInstance.useGen(true);
  return dcInstance.executeQuery('AllUsers', undefined, inputOpts);
}
exports.allUsers = allUsers;

