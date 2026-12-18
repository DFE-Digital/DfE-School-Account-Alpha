module.exports = function (router) {
  var version = 'v5'

  function setLocalAuthority(req) {
    req.session.data['userType'] = 'localAuthority'
    delete req.session.data['singleHome']
    delete req.session.data['censusStatus']
  }

  function setSingleHome(req) {
    if (req.query.singleHome) {
      req.session.data['singleHome'] = req.query.singleHome
      delete req.session.data['userType']
      delete req.session.data['censusStatus']
    }
  }

  router.get('/orange/' + version + '/emails/local-authority-census-open', function (req, res) {
    setLocalAuthority(req)
    res.render('/orange/' + version + '/emails/local-authority-census-open', {})
  })

  router.post('/orange/' + version + '/emails/local-authority-census-open', function (req, res) {
    setLocalAuthority(req)
    res.redirect('/orange/' + version + '/sign-in')
  })

  router.get('/orange/' + version + '/emails/local-authority-census-action-required', function (req, res) {
    setLocalAuthority(req)
    res.render('/orange/' + version + '/emails/local-authority-census-action-required', {})
  })

  router.post('/orange/' + version + '/emails/local-authority-census-action-required', function (req, res) {
    setLocalAuthority(req)
    req.session.data['censusStatus'] = 'actionRequired'
    res.redirect('/orange/' + version + '/sign-in')
  })

  router.get('/orange/' + version + '/emails/update-email', function (req, res) {
    setSingleHome(req)
    res.render('/orange/' + version + '/emails/update-email', {})
  })

  router.get('/orange/' + version + '/sign-in', function (req, res) {
    setSingleHome(req)
    res.render('/orange/' + version + '/sign-in', {})
  })

  router.post('/orange/' + version + '/sign-in', function (req, res) {
    res.redirect('/orange/' + version + '/password')
  })

  router.get('/orange/' + version + '/password', function (req, res) {
    res.render('/orange/' + version + '/password', {})
  })

  router.post('/orange/' + version + '/password', function (req, res) {
    res.redirect('/orange/' + version + '/mfa')
  })

  router.get('/orange/' + version + '/mfa', function (req, res) {
    res.render('/orange/' + version + '/mfa', {})
  })

  router.post('/orange/' + version + '/mfa', function (req, res) {
    if (req.session.data['userType'] == 'localAuthority') {
      delete req.session.data['singleHome']
      res.redirect('/orange/' + version + '/compliance/census-details')
    } else if (req.session.data['singleHome'] == 'thinLine') {
      delete req.session.data['userType']
      res.redirect('/orange/' + version + '/compliance/census-details')
    } else if (req.session.data['singleHome'] == 'combined') {
      delete req.session.data['userType']
      res.redirect('/orange/' + version + '/single-combined-home')
    } else if (req.session.data['singleHome'] == 'priority') {
      delete req.session.data['userType']
      res.redirect('/orange/' + version + '/single-priority-home')
    } else if (req.session.data['singleHome'] == 'nowNextLater') {
      delete req.session.data['userType']
      res.redirect('/orange/' + version + '/single-now-next-later-home')
    } else if (req.session.data['singleHome'] == 'roleLed') {
      delete req.session.data['userType']
      res.redirect('/orange/' + version + '/single-role-led-home')
    } else {
      res.redirect('/orange/' + version + '/single-school')
    }
  })
}
