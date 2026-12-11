function LPS(str1, str2, n, m) {
    let dp = Array(str1.length + 1).fill(null).map(() => Array(str2.length + 1).fill(-1));
    if(n==0 || m==0){
        return 0;
    }
    if(dp[n][m] != -1){
        return dp[n][m];
    }   
    if(str1[n-1] == str2[m-1]){
        dp[n][m] = 1 + LPS(str1, str2, n-1, m-1);
    }
    else{
        dp[n][m] = Math.max(LPS(str1, str2, n, m-1), LPS(str1, str2, n-1, m));
    }
    return dp[n][m];

}
export const getLPS=(req, res) => {
    const str1 = req.query.str1;
    if(!str1){
        res.send("Please provide str1 query parameter");
        return;
    }
    const str2 = str1.split("").reverse().join("");;
    const len1 = str1.length;
    const len2 = str2.length;
    const ans = LPS(str1, str2, len1, len2);
    res.send(ans);
}