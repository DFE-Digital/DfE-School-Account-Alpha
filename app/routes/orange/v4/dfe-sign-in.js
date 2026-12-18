module.exports = function (router) {
  var version = 'v4'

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
    res.redirect('/orange/' + version + '/mfa')
  })

  router.get('/orange/' + version + '/mfa', function (req, res) {
    res.render('/orange/' + version + '/mfa', {})
  })

  router.post('/orange/' + version + '/mfa', function (req, res) {
    if (req.session.data['singleHome'] == 'priority') {
      res.redirect('/orange/' + version + '/single-priority-home')
    } else {
      res.redirect('/orange/' + version + '/single-combined-home')
    }
  })
}
