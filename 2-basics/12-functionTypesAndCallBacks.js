function addAndHandle(n1, n2, cb) {
    var result = n1 + n2;
    cb(result);
}
addAndHandle(8, 8, function (r) {
    console.log(r);
});
