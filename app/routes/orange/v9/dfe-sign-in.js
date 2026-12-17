module.exports = function (router) {
  var version = 'v9'

  router.get('/orange/' + version + '/emails/service-invite', function (req, res) {
    res.render('/orange/' + version + '/emails/service-invite', {})
  })

  router.post('/orange/' + version + '/emails/service-invite', function (req, res) {
    res.redirect('/orange/' + version + '/start')
  })

  router.get('/orange/' + version + '/emails/update-email', function (req, res) {
    res.render('/orange/' + version + '/emails/update-email', {})
  })

  router.get('/orange/' + version + '/start', function (req, res) {
    res.render('/orange/' + version + '/start', {})
  })

  router.post('/orange/' + version + '/start', function (req, res) {
    res.redirect('/orange/' + version + '/sign-in')
  })

  router.get('/orange/' + version + '/sign-in', function (req, res) {
    res.render('/orange/' + version + '/sign-in', {})
  })

  router.post('/orange/' + version + '/sign-in', function (req, res) {
    res.redirect('/orange/' + version + '/password')
  })

  router.get('/orange/' + version + '/password', function (req, res) {
    res.render('/orange/' + version + '/password', {})
  })

  router.post('/orange/' + version + '/password', function (req, res) {
    res.redirect('/orange/' + version + '/verify')
  })

  router.get('/orange/' + version + '/verify', function (req, res) {
    res.render('/orange/' + version + '/verify', {})
  })

  router.post('/orange/' + version + '/verify', function (req, res) {
    res.redirect('/orange/' + version + '/mfa')
  })

  router.get('/orange/' + version + '/mfa', function (req, res) {
    res.render('/orange/' + version + '/mfa', {})
  })

  router.post('/orange/' + version + '/mfa', function (req, res) {
    if (req.session.data['userType'] == 'multiAcademyTrust') {
      res.redirect('/orange/' + version + '/select-an-organisation')
    } else if (
      req.session.data['userType'] == 'singleSchool' ||
      req.session.data['userType'] == 'localAuthority'
    ) {
      res.redirect('/orange/' + version + '/homepage')
    } else if (req.session.data['aBTesting'] == 'thinLine') {
      res.redirect('/orange/' + version + '/compliance/census-details')
    } else if (req.session.data['aBTesting'] == 'combined') {
      res.redirect('/orange/' + version + '/single-combined-home')
    } else if (req.session.data['aBTesting'] == 'priority') {
      res.redirect('/orange/' + version + '/single-priority-home')
    } else if (req.session.data['aBTesting'] == 'nowNextLater') {
      res.redirect('/orange/' + version + '/single-now-next-later-home')
    } else if (req.session.data['aBTesting'] == 'roleLed') {
      res.redirect('/orange/' + version + '/single-role-led-home')
    } else {
      res.redirect('/orange/' + version + '/homepage')
    }
  })

  router.get('/orange/' + version + '/homepage', function (req, res) {
    res.render('/orange/' + version + '/homepage', {})
  })

  router.get('/orange/' + version + '/select-an-organisation', function (req, res) {
    res.render(version + '/select-an-organisation', {})
  })

  router.post('/orange/' + version + '/select-an-organisation', function (req, res) {
    if (req.session.data['organisation'] == 'Our Community Multi Academy Trust') {
      req.session.data['overView'] = 'true'
    }
    res.redirect('/orange/' + version + '/homepage')
  })
}
