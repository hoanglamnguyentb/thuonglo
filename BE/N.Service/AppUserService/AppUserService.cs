using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using N.Extensions;
using N.Model;
using N.Model.Entities;
using N.Service.AppUserService.Dto;
using N.Service.AppUserService.Request;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.Core.Generator;
using N.Service.OperationService;
using N.Service.RoleService;
using N.Service.UserRoleService;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace N.Service.AppUserService
{
    public class AppUserService : Service<AppUser>, IAppUserService
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly SignInManager<AppUser> _signInManager;
        private readonly IOperationService _operationService;
        private readonly IUserRoleService _userRoleService;
        private readonly IRoleService _roleService;

        public AppUserService(
            UserManager<AppUser> userManager,
            SignInManager<AppUser> signInManager,
            IOperationService operationService,
            AppDbContext context,
            IUserRoleService userRoleService,
            IRoleService roleService) : base(context)

        {
            _userManager = userManager;
            _signInManager = signInManager;
            _operationService = operationService;
            _userRoleService = userRoleService;
            _roleService = roleService;
        }
        public async Task<AppUserDto> ChangePassword(Guid? id, string oldPassword, string newPassword, string confirmPassword)
        {
            if (string.IsNullOrEmpty(newPassword))
                throw new Exception("The password is empty");

            if (newPassword != confirmPassword)
                throw new Exception("Mật khẩu nhập lại không trùng khớp với mật khẩu mới");

            var user = await _userManager.FindByIdAsync(id.ToString()) ?? throw new Exception("Không tìm thấy tài khoản");
            if (!await _userManager.CheckPasswordAsync(user, oldPassword))
                throw new Exception("Mật khẩu cũ không chính xác");

            var data = await _userManager.ChangePasswordAsync(user, oldPassword, newPassword);
            if (!data.Succeeded)
                throw new Exception("Đổi mật khẩu thất bại: " + string.Join(", ", data.Errors.Select(x => x.Description)));

            return AppUserDto.FromAppUser(user);
        }

        public async Task<LoginResponseDto> LoginUser(string username, string password)
        {
            //var groupSoLanDangNhapToiDa = _dM_NhomDanhMucRepository.FindBy(x => x.GroupCode == MaDanhMucConstant.SOLANDANGNHAPTOIDA).FirstOrDefault();
            if (string.IsNullOrEmpty(password))
                throw new Exception("Tài khoản hoặc mật khẩu không chính xác");

            if (long.TryParse(password, out var number))
            {
                if (number > int.MaxValue || number < 0)
                    throw new Exception("Tài khoản hoặc mật khẩu không chính xác");
            }

            var user = await _userManager.FindByNameAsync(username) ?? throw new Exception("Tài khoản hoặc mật khẩu không chính xác");

            //Kiểm tra xem tài khoản có bị khóa không
            if (user.LockoutEnabled && user.LockoutEnd > DateTime.Now)
            {
                throw new Exception($"{DateTime.Now.ToString("dd/MM/yyyy HH:mm:ss")}: Tài khoản đã bị khóa. Thử lại sau: {user.LockoutEnd.Value:dd/MM/yyyy HH:mm}");
            }
            else if (user.LockoutEnabled)
            {
                user.AccessFailedCount = 0;
                user.LockoutEnabled = false;
                await _userManager.UpdateAsync(user);
            }

            var isPasswordValid = await _userManager.CheckPasswordAsync(user, password);

            return GenToken(user);
        }

        public async Task<LoginResponseDto> RefreshToken(string refreshToken)
        {
            // Note: The cache-related logic is commented out in the original code, so it's omitted here.
            // If you need to reimplement it, you'll need to adjust accordingly.
            throw new NotImplementedException("Refresh token logic with cache is not implemented.");
        }

        public async Task<AppUserDto> CheckLogin(Guid? id)
        {
            var user = await this.GetByIdAsync(id) ?? throw new Exception("Can't find user");
            return AppUserDto.FromAppUser(user);
        }

        public async Task<string> ResetPassword(string email, string baseUri)
        {
            var user = await _userManager.FindByEmailAsync(email) ?? throw new Exception("There is no user with this Email address");

            var token = await _userManager.GeneratePasswordResetTokenAsync(user);
            var password = Guid.NewGuid().ToString().Substring(0, 8);
            var data = await _userManager.ResetPasswordAsync(user, token, password);

            if (!data.Succeeded)
                throw new Exception("Password reset failed: " + data.Errors.FirstOrDefault()?.Code);

            //EmailProvider.SendMailResetPassword(user.Email, password, baseUri);
            return password;
        }

        public async Task<AppUserDto> Update(AppUser user)
        {
            var data = await _userManager.UpdateAsync(user);
            if (!data.Succeeded)
                throw new Exception("Update user failed: " + string.Join(", ", data.Errors.Select(x => x.Description)));

            return AppUserDto.FromAppUser(user);
        }

        public LoginResponseDto GenToken(AppUser? user, string? refreshToken = null)
        {
            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString(), nameof(Guid)),
            };

            if (!string.IsNullOrEmpty(user.Name))
                claims.Add(new Claim(ClaimTypes.Name, user.Name));
            if (!string.IsNullOrEmpty(user.Permissions))
                claims.Add(new Claim(ClaimTypes.Authentication, user.Permissions));

            var listRole = _context.UserRole.Where(x => x.UserId == user.Id)
                .Join(_context.Role,
                userRole => userRole.RoleId,
                role => role.Id,
                (userRole, role) => new { role.Code })
                .Select(x => x.Code)
                .Distinct()
                .ToList() ?? new List<string>();

            //claims.Add(new Claim(ClaimTypes.Role, string.Join(",", listRole)));

            foreach (var role in listRole)
            {
                claims.Add(new Claim(ClaimTypes.Role, role));
            }

            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.UTF8.GetBytes(AppSettings.AuthSetting.Key);

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.Now.AddHours(15),
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);
            var tokenString = tokenHandler.WriteToken(token);

            var userTo = AppUserDto.FromAppUser(user);
            userTo.ListRole = listRole;

            return new LoginResponseDto
            {
                User = userTo,
                AccessToken = tokenString,
                RefreshToken = refreshToken,
                ExpiresIn = token.ValidTo
            };
        }

        private string GenRefreshToken(Guid? userId)
        {
            var refreshToken = Generator.Base64FromBytes(64);
            // Cache logic is commented out in the original code, so it's omitted here.
            return refreshToken;
        }

        public Task<AppUser?> GetByUserName(string UserName)
        {
            return _userManager.FindByNameAsync(UserName);
        }

        public async Task<AppUserDto> GetInfo(Guid? id)
        {
            var user = await _userManager.FindByIdAsync(id.ToString()) ?? throw new Exception("Không tìm thấy thông tin người dùng");
            var userInfor = AppUserDto.FromAppUser(user);

            var userDto = new AppUserDto
            {
                Id = id,
                Name = userInfor.Name,
                Email = userInfor.Email,
                Gender = userInfor.Gender,
                Picture = userInfor.Picture,
                Type = userInfor.Type,
                IdJoin = user.Id,
                PhoneNumber = userInfor.PhoneNumber,
                UserName = userInfor.UserName,
                DiaChi = userInfor.DiaChi,
                NgaySinh = userInfor.NgaySinh,
                CCCD = userInfor.CCCD,
                AnhDaiDien = userInfor.AnhDaiDien,
                SoDu = userInfor.SoDu
            };

            // lấy list role theo vai trò (nhóm quyền)
            var sumRole = await _context.UserRole.Where(x => x.UserId == userDto.IdJoin)
                .Join(_context.Role,
                userRole => userRole.RoleId,
                role => role.Id,
                (userRole, role) => new { role.Code })
                .Select(x => x.Code)
                .Distinct()
                .ToListAsync() ?? new List<string>();

            // gộp lại

            userDto.ListRole = sumRole ?? new List<string>();
            userDto.MenuData = await _operationService.GetListMenu(user.Id, userDto.ListRole);

            return userDto;
        }

        public async Task<AppUserDto> GetDto(Guid? id)
        {
            var user = await _userManager.FindByIdAsync(id.ToString()) ?? throw new Exception("Không tìm thấy thông tin người dùng");

            var userDto = new AppUserDto
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                Gender = user.Gender,
                Picture = user.Picture,
                CCCD = user.CCCD,
                DiaChi = user.DiaChi,
                NgaySinh = user.NgaySinh,
                Type = user.Type,
            };
            return userDto;
        }

        public async Task<AppUserDto> RegisterUser(RegisterViewModel model)
        {
            if (string.IsNullOrWhiteSpace(model.UserName) || string.IsNullOrWhiteSpace(model.Password))
                throw new Exception("Tên đăng nhập và mật khẩu không được để trống");

            var existingUser = await _userManager.FindByNameAsync(model.UserName);
            if (existingUser != null)
                throw new Exception("Tài khoản đã tồn tại");

            var existingEmail = await _userManager.FindByEmailAsync(model.Email);
            if (existingEmail != null)
                throw new Exception("Email đã tồn tại");

            var user = new AppUser
            {
                UserName = model.UserName,
                Email = model.Email,
            };

            var createResult = await _userManager.CreateAsync(user, model.Password);
            if (!createResult.Succeeded)
                throw new Exception("Đăng ký thất bại: " + string.Join(", ", createResult.Errors.Select(e => e.Description)));

            return AppUserDto.FromAppUser(user);
        }

        private async Task IncrementFailedLoginAttempts(AppUser user)
        {
            user.AccessFailedCount++;
            await _userManager.UpdateAsync(user);
        }

        private async Task ResetFailedLoginAttempts(AppUser user)
        {
            user.AccessFailedCount = 0;
            user.LockoutEnd = null;
            user.LockoutEnabled = false;
            await _userManager.UpdateAsync(user);
        }

        public async Task<PagedList<AppUserDto>> GetData(AppUserSearch search, AppUserDto userDto = null)
        {
            try
            {
                var query =
                  from user in GetQueryable()
                  join userRole in _userRoleService.GetQueryable()
                      on user.Id equals userRole.UserId into ur
                  from userRole in ur.DefaultIfEmpty()

                  join role in _roleService.GetQueryable()
                      on userRole.RoleId equals role.Id into rr
                  from role in rr.DefaultIfEmpty()

                  group role by user into g
                  select new AppUserDto
                  {
                      Id = g.Key.Id,
                      UserName = g.Key.UserName,
                      Name = g.Key.Name,
                      Roles = g.Where(x => x != null).ToList(),
                      ListRole = g.Where(x => x != null).Select(x => x.Name).ToList(),
                      LockoutEnabled = g.Key.LockoutEnabled
                  };

                if (search != null)
                {
                    if (!string.IsNullOrEmpty(search.Email))
                        query = query.Where(x => !string.IsNullOrEmpty(x.Email) && x.Email.Contains(search.Email));

                    if (!string.IsNullOrEmpty(search.Name))
                        query = query.Where(x => !string.IsNullOrEmpty(x.Name) && x.Name.Contains(search.Name));

                    if (!string.IsNullOrEmpty(search.UserName))
                        query = query.Where(x => !string.IsNullOrEmpty(x.UserName) && x.UserName.Contains(search.UserName));

                    if (!string.IsNullOrEmpty(search.DiaChi))
                        query = query.Where(x => !string.IsNullOrEmpty(x.DiaChi) && x.DiaChi.Contains(search.DiaChi));

                    if (!string.IsNullOrEmpty(search.SearchText))
                    {
                        var searchText = search.SearchText;
                        query = query.Where(x => x.UserName.Contains(searchText) || x.Name.Contains(searchText));
                    }

                    if (search.VaiTro != null && search.VaiTro.Any())
                    {
                        var lstRole = _context.Role.Where(x => search.VaiTro.Contains(x.Code)).Select(x => x.Id).ToList();
                        var listUserId = _context.UserRole.Where(x => lstRole.Contains(x.RoleId)).Select(x => x.UserId).ToList();
                        query = query.Where(x => x.Id.HasValue && listUserId.Contains(x.Id.Value));
                    }

                    if (!string.IsNullOrEmpty(search.Type))
                    {
                        query = query.Where(x => x.Type == search.Type);
                    }
                }

                query = query.OrderByDescending(x => x.Id);
                var result = await PagedList<AppUserDto>.CreateAsync(query, search);

                foreach (var item in result.Items)
                {
                    var listRoleId = _context.UserRole.Where(x => x.UserId == item.Id).Select(x => x.RoleId).ToList();
                    var listDepartmentId = _context.UserRole.Where(x => x.UserId == item.Id).Select(x => x.DepartmentId).ToList();

                    var lstRole = _context.Role.Where(x => listRoleId.Contains(x.Id)).ToList();
                    var listRoleCode = lstRole.Select(x => x.Code).ToList();
                }

                return result;
            }
            catch (Exception ex)
            {
                throw new Exception("Failed to retrieve user data: " + ex.Message);
            }
        }
    }
}