module.exports = function (router) {
  var version = 'v1'

  router.get('/blue/' + version + '/test', function (req, res) {
    res.render('/blue/' + version + '/test', {})
  })

  router.post('/blue/' + version + '/test', function (req, res) {
    res.redirect('/blue/' + version + '/next-page')
  })
}
