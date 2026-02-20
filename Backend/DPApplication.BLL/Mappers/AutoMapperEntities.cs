using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using AutoMapper;
using DPApplication.BLL.Models;
using DPApplication.DAL.Entities;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace DPApplication.BLL.Mappers
{
    public class AutoMapperEntities : Profile
    {
        public AutoMapperEntities()
        {
            CreateMap<Doctor, DoctorResponseDto>().ReverseMap();
        }
    }
}
