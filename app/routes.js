//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here

require('./routes/orange/v1/test-routes.js')(router)
require('./routes/orange/v2/dfe-sign-in.js')(router)
require('./routes/orange/v3/dfe-sign-in.js')(router)
require('./routes/orange/v4/common.js')(router)
require('./routes/orange/v4/dfe-sign-in.js')(router)
require('./routes/orange/v5/common.js')(router)
require('./routes/orange/v5/dfe-sign-in.js')(router)
require('./routes/orange/v6/common.js')(router)
require('./routes/orange/v6/dfe-sign-in.js')(router)
require('./routes/orange/v7/common.js')(router)
require('./routes/orange/v7/dfe-sign-in.js')(router)
require('./routes/orange/v8/common.js')(router)
require('./routes/orange/v8/dfe-sign-in.js')(router)
require('./routes/orange/v8-dev/common.js')(router)
require('./routes/orange/v8-dev/dfe-sign-in.js')(router)
require('./routes/orange/v9/common.js')(router)
require('./routes/orange/v9/dfe-sign-in.js')(router)
require('./routes/orange/v9-dev/common.js')(router)
require('./routes/orange/v9-dev/dfe-sign-in.js')(router)
