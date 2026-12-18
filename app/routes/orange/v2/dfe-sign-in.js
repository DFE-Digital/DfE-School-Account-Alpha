module.exports = function (router) {
  var version = 'v2'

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
    res.redirect('/orange/' + version + '/single-school')
  })
}
