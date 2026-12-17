module.exports = function (router) {
  var version = 'v9'

  router.get('/blue/' + version + '/single-school', function (req, res) {
    if (req.session.data['aBTesting'] == 'priority') {
      res.redirect('/blue/' + version + '/single-priority-home')
    } else if (req.session.data['aBTesting'] == 'nowNextLater') {
      res.redirect('/blue/' + version + '/single-now-next-later-home')
    } else if (req.session.data['aBTesting'] == 'roleLed') {
      res.redirect('/blue/' + version + '/single-role-led-home')
    } else {
      res.redirect('/blue/' + version + '/single-combined-home')
    }
  })

  router.post('/blue/' + version + '/single-school', function (req, res) {
    if (req.session.data['aBTesting'] == 'priority') {
      res.redirect('/blue/' + version + '/single-priority-home')
    } else if (req.session.data['aBTesting'] == 'nowNextLater') {
      res.redirect('/blue/' + version + '/single-now-next-later-home')
    } else if (req.session.data['aBTesting'] == 'roleLed') {
      res.redirect('/blue/' + version + '/single-role-led-home')
    } else {
      res.redirect('/blue/' + version + '/single-combined-home')
    }
  })

  router.get('/blue/' + version + '/compliance/census-details', function (req, res) {
    res.render('/blue/' + version + '/compliance/census-details', {})
  })

  router.post('/blue/' + version + '/compliance/census-details', function (req, res) {
    req.session.data['censusStatus'] = 'Approved'

    if (req.session.data['userType'] == 'localAuthority') {
      res.redirect('/blue/' + version + '/emails/local-authority-census-action-required')
    } else {
      res.redirect('/blue/' + version + '/compliance/collect')
    }
  })
}
