namespace N.Api.Dto
{
    public class CheckerResult
    {
        public bool Status { get; set; }
        public string Message { get; set; }

        public CheckerResult(bool status, string message)
        {
            Status = status;
            Message = message;
        }

        public static CheckerResult Success(string msg = "Giao dịch hợp lệ")
            => new CheckerResult(true, msg);

        public static CheckerResult Error(string msg)
            => new CheckerResult(false, msg);
    }
}