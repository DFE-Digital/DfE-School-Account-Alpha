module.exports = function (router) {
  var version = 'v5'

  router.get('/orange/' + version + '/single-school', function (req, res) {
    if (req.session.data['singleHome'] == 'priority') {
      res.redirect('/orange/' + version + '/single-priority-home')
    } else if (req.session.data['singleHome'] == 'nowNextLater') {
      res.redirect('/orange/' + version + '/single-now-next-later-home')
    } else if (req.session.data['singleHome'] == 'roleLed') {
      res.redirect('/orange/' + version + '/single-role-led-home')
    } else {
      res.redirect('/orange/' + version + '/single-combined-home')
    }
  })

  router.post('/orange/' + version + '/single-school', function (req, res) {
    if (req.session.data['singleHome'] == 'priority') {
      res.redirect('/orange/' + version + '/single-priority-home')
    } else if (req.session.data['singleHome'] == 'nowNextLater') {
      res.redirect('/orange/' + version + '/single-now-next-later-home')
    } else if (req.session.data['singleHome'] == 'roleLed') {
      res.redirect('/orange/' + version + '/single-role-led-home')
    } else {
      res.redirect('/orange/' + version + '/single-combined-home')
    }
  })

  router.get('/orange/' + version + '/compliance/census-details', function (req, res) {
    res.render('/orange/' + version + '/compliance/census-details', {})
  })

  router.post('/orange/' + version + '/compliance/census-details', function (req, res) {
    req.session.data['censusStatus'] = 'DfE reviewing'

    if (req.session.data['userType'] == 'localAuthority') {
      res.redirect('/orange/' + version + '/emails/local-authority-census-action-required')
    } else {
      res.redirect('/orange/' + version + '/compliance/census-details')
    }
  })
}
